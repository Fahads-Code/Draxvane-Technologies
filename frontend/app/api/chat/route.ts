import { NextResponse } from "next/server";
import {
  assistantModel,
  buildGroundedAssistantPrompt,
  languageHintFor,
} from "../../../lib/assistant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type ChatRole = "user" | "assistant";
type IncomingMessage = { role: ChatRole; content: string };

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const FALLBACK_MODEL =
  process.env.GROQ_FALLBACK_MODEL?.trim() || "openai/gpt-oss-20b";
const MODEL_CANDIDATES = Array.from(
  new Set([assistantModel, FALLBACK_MODEL].filter(Boolean)),
);

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const MAX_MESSAGES = 10;
const MAX_MESSAGE_CHARS = 1_500;
const MAX_TOTAL_CHARS = 6_000;
const DAILY_REQUEST_CAP = 850;

const buckets = new Map<string, { count: number; resetAt: number }>();

let dayStamp = "";
let dayCount = 0;

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown";
  return ip;
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    ""
  )
    .split(",")[0]
    .trim();

  if (!host) return true;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function checkRateLimit(key: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }

  if (bucket.count >= MAX_PER_WINDOW) {
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { ok: true };
}

function checkDailyCap(): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== dayStamp) {
    dayStamp = today;
    dayCount = 0;
  }
  if (dayCount >= DAILY_REQUEST_CAP) return false;
  dayCount += 1;
  return true;
}

function pruneBuckets() {
  if (buckets.size < 2_000) return;
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (now >= bucket.resetAt) buckets.delete(key);
  }
}

function sanitizeMessages(value: unknown): IncomingMessage[] | null {
  if (!Array.isArray(value) || value.length === 0) return null;

  const items = value.slice(-MAX_MESSAGES);
  const messages: IncomingMessage[] = [];
  let totalChars = 0;

  // Walk backwards so the newest message is always kept, even when older
  // history has to be dropped to stay inside the token budget.
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (!item || typeof item !== "object") continue;

    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;

    if (role !== "user" && role !== "assistant") continue;
    if (typeof content !== "string") continue;

    const trimmed = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (!trimmed) continue;

    if (messages.length > 0 && totalChars + trimmed.length > MAX_TOTAL_CHARS) {
      break;
    }

    messages.unshift({ role, content: trimmed });
    totalChars += trimmed.length;
  }

  return messages.length ? messages : null;
}

function jsonError(
  message: string,
  status: number,
  headers?: Record<string, string>,
) {
  return NextResponse.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store", ...headers } },
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY?.trim();

  if (!apiKey) {
    console.error("[chat] GROQ_API_KEY is not set");
    return jsonError(
      "The AI assistant is not configured yet. Please chat with us on WhatsApp instead.",
      503,
    );
  }

  const key = clientKey(request);

  if (!isAllowedOrigin(request)) {
    return jsonError("This request is not allowed.", 403);
  }

  const limit = checkRateLimit(key);

  if (!limit.ok) {
    return jsonError(
      "You've sent quite a few messages. Please wait a few minutes, or chat with us on WhatsApp.",
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  pruneBuckets();

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Please send a valid message.", 400);
  }

  const messages = sanitizeMessages(
    (payload as { messages?: unknown } | null)?.messages,
  );

  if (!messages) {
    return jsonError("Please send a message first.", 400);
  }

  if (messages[messages.length - 1]?.role !== "user") {
    return jsonError("The last message must come from the visitor.", 400);
  }

  if (!checkDailyCap()) {
    return jsonError(
      "The AI assistant is taking a short break. Please chat with us on WhatsApp and the team will help you right away.",
      429,
    );
  }

  const lastUserMessage = [...messages]
    .reverse()
    .find((message) => message.role === "user");
  const userText = lastUserMessage?.content ?? "";
  const systemContent = `${buildGroundedAssistantPrompt(userText)}

## Current turn
${languageHintFor(userText)}`;

  // The free plan applies limits per model, so a smaller fallback model keeps
  // the assistant useful if the main model's daily budget is used up.
  let lastStatus = 502;

  for (const model of MODEL_CANDIDATES) {
    let upstream: Response;

    try {
      upstream = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemContent },
            ...messages,
          ],
          temperature: 0.55,
          max_completion_tokens: 700,
          top_p: 0.95,
          stream: true,
          reasoning_effort: "low",
          include_reasoning: false,
        }),
        signal: request.signal,
      });
    } catch (error) {
      if ((error as Error).name === "AbortError") {
        return new Response(null, { status: 499 });
      }
      console.error("[chat] Groq request failed", error);
      return jsonError(
        "The assistant could not be reached. Please try again, or chat with us on WhatsApp.",
        502,
      );
    }

    if (upstream.ok && upstream.body) {
      return new Response(upstream.body, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
          "X-Accel-Buffering": "no",
        },
      });
    }

    const detail = await upstream.text().catch(() => "");
    console.error(
      "[chat] Groq error",
      model,
      upstream.status,
      detail.slice(0, 500),
    );
    lastStatus = upstream.status;

    // Quota, availability, and transient upstream errors can succeed on fallback.
    if ([429, 404, 500, 502, 503].includes(upstream.status)) continue;
    break;
  }

  if (lastStatus === 401 || lastStatus === 403) {
    return jsonError(
      "The AI assistant is not configured correctly. Please chat with us on WhatsApp instead.",
      503,
    );
  }

  if (lastStatus === 429) {
    return jsonError(
      "The assistant is receiving a lot of messages right now. Please try again in a minute, or chat with us on WhatsApp.",
      429,
    );
  }

  if (lastStatus === 404) {
    return jsonError(
      "The AI assistant is unavailable right now. Please chat with us on WhatsApp instead.",
      503,
    );
  }

  return jsonError(
    "The assistant is unavailable right now. Please try again, or chat with us on WhatsApp.",
    502,
  );
}
