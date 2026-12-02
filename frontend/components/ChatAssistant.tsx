"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { bookingUrl, whatsappUrl } from "../lib/services";
import styles from "./ChatAssistant.module.css";

type ChatRole = "user" | "assistant";

type Message = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  /** Error copy shown in the bubble but never sent back as context. */
  failed?: boolean;
};

const STORAGE_KEY = "draxvane-assistant-v1";
const MAX_STORED_MESSAGES = 24;

const GREETING =
  "Hi, I'm Draxvane's AI assistant. I can help you understand our services, timelines, process, or the right next step for your project. How can I help you today?";

const QUICK_PROMPTS = [
  "What services do you offer?",
  "I need a website - what’s the process?",
  "How does pricing work?",
  "Website ka kitna charge hai?",
];

function nowIso() {
  return new Date().toISOString();
}

function nextId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createGreeting(): Message {
  return {
    id: "greeting",
    role: "assistant",
    content: GREETING,
    createdAt: "",
  };
}

function formatTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

/** Keep model output readable without shipping a full markdown renderer. */
function formatMessage(content: string) {
  return content
    .replace(/\r\n/g, "\n")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .trim();
}

function loadStoredMessages(): Message[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    const messages = parsed
      .filter(
        (item): item is Record<string, unknown> =>
          !!item && typeof item === "object",
      )
      .map((item): Message | null => {
        const role = item.role === "user" || item.role === "assistant" ? item.role : null;
        const content = typeof item.content === "string" ? item.content : "";
        const createdAt =
          typeof item.createdAt === "string" && !Number.isNaN(new Date(item.createdAt).getTime())
            ? item.createdAt
            : nowIso();
        const id = typeof item.id === "string" && item.id ? item.id : nextId();
        const failed = item.failed === true ? true : undefined;
        if (!role || !content.trim()) return null;
        return { id, role, content, createdAt, failed };
      })
      .filter((item): item is Message => item !== null)
      .slice(-MAX_STORED_MESSAGES);

    return messages.length ? messages : null;
  } catch {
    return null;
  }
}

function persistMessages(messages: Message[]) {
  if (typeof window === "undefined") return;
  try {
    const safe = messages
      .filter((message) => message.content.trim())
      .slice(-MAX_STORED_MESSAGES)
      .map(({ id, role, content, createdAt, failed }) => ({
        id,
        role,
        content,
        createdAt,
        failed: failed || undefined,
      }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
}

async function readTokenStream(
  response: Response,
  onToken: (token: string) => void,
) {
  if (!response.body) throw new Error("The assistant returned an empty response.");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let done = false;

  const handleEvent = (event: string) => {
    for (const line of event.split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue;

      const data = line.slice(5).trim();
      if (!data) continue;
      if (data === "[DONE]") {
        done = true;
        return;
      }

      try {
        const parsed = JSON.parse(data);
        const token = parsed?.choices?.[0]?.delta?.content;
        if (typeof token === "string" && token) onToken(token);
      } catch {
        // Keep-alive comments and partial frames can be ignored safely.
      }
    }
  };

  while (!done) {
    const { value, done: streamDone } = await reader.read();
    if (streamDone) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split(/\r?\n\r?\n/);
    buffer = events.pop() ?? "";

    for (const event of events) {
      handleEvent(event);
      if (done) break;
    }
  }

  if (buffer.trim()) handleEvent(buffer);
}

function SparkleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 18.5 4.5 20l.7-3A8 8 0 1 1 7 18.5Z" />
      <path d="M8.5 10h7M8.5 13h4.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 12 19.5 4.5 15.3 19.5 11.9 13.4 4.5 12Z" />
      <path d="M11.9 13.4 19.5 4.5" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <rect x="7" y="7" width="10" height="10" rx="2" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 5v4h-4" />
    </svg>
  );
}

function TypingDots() {
  return (
    <span className={styles.typing} aria-label="Assistant is typing">
      <span />
      <span />
      <span />
    </span>
  );
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([createGreeting()]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const streamingRef = useRef(false);

  useEffect(() => {
    const stored = loadStoredMessages();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate client-only chat history after mount
    if (stored) setMessages(stored);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    persistMessages(messages);
  }, [messages, hydrated]);

  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streaming, open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        abortRef.current?.abort();
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  function closePanel() {
    abortRef.current?.abort();
    setOpen(false);
    launcherRef.current?.focus();
  }

  function clearConversation() {
    abortRef.current?.abort();
    streamingRef.current = false;
    setStreaming(false);
    setError(null);
    setInput("");
    const fresh = [createGreeting()];
    setMessages(fresh);
    persistMessages(fresh);
    inputRef.current?.focus();
  }

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || streamingRef.current) return;

    streamingRef.current = true;

    const userMessage: Message = {
      id: nextId(),
      role: "user",
      content: text,
      createdAt: nowIso(),
    };
    const assistantId = nextId();
    const assistantCreatedAt = nowIso();
    const history = [...messages, userMessage]
      .filter((message) => !message.failed)
      .map(({ role, content }) => ({ role, content }));

    setMessages((current) => [
      ...current,
      userMessage,
      { id: assistantId, role: "assistant", content: "", createdAt: assistantCreatedAt },
    ]);
    setInput("");
    setError(null);
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let received = false;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let message =
          "Something went wrong on our side. Please try again, or chat with us on WhatsApp.";
        try {
          const data = await response.json();
          if (typeof data?.error === "string") message = data.error;
        } catch {
          // Keep the friendly default.
        }
        throw new Error(message);
      }

      await readTokenStream(response, (token) => {
        received = true;
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? { ...message, content: message.content + token }
              : message,
          ),
        );
      });

      if (!received) {
        throw new Error(
          "I didn't catch that. Please try again, or chat with us on WhatsApp.",
        );
      }
    } catch (caught) {
      const wasAborted = controller.signal.aborted;
      const message = wasAborted
        ? "Response stopped."
        : caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again, or chat with us on WhatsApp.";

      if (wasAborted && received) {
        // Keep the partial answer that already arrived.
      } else if (!received) {
        setMessages((current) =>
          current.map((item) =>
            item.id === assistantId
              ? { ...item, content: message, failed: !wasAborted }
              : item,
          ),
        );
      } else {
        setError(message);
      }
    } finally {
      streamingRef.current = false;
      setStreaming(false);
      abortRef.current = null;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (streaming) {
      abortRef.current?.abort();
      return;
    }
    void send(input);
  }

  const showQuickPrompts =
    !streaming && messages.length === 1 && messages[0]?.id === "greeting";

  return (
    <div className={styles.root}>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          className={styles.launcher}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="draxvane-assistant"
          aria-label="Open the Draxvane AI assistant"
        >
          <span className={styles.launcherIcon} aria-hidden="true">
            <SparkleIcon />
          </span>
          <span className={styles.launcherText}>
            <strong>Ask Draxvane</strong>
            <small>Services, pricing &amp; next steps</small>
          </span>
          <span className={styles.liveDot} aria-hidden="true" />
        </button>
      )}

      {open && (
        <section
          id="draxvane-assistant"
          className={styles.panel}
          role="dialog"
          aria-modal="false"
          aria-labelledby="draxvane-assistant-title"
        >
          <header className={styles.header}>
            <span className={styles.avatar} aria-hidden="true">
              <SparkleIcon />
            </span>
            <div className={styles.headerCopy}>
              <strong id="draxvane-assistant-title">Draxvane Assistant</strong>
              <span>
                <i className={styles.statusDot} aria-hidden="true" />
                Here to help with your project
              </span>
            </div>
            <div className={styles.headerActions}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={clearConversation}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <RefreshIcon />
              </button>
              <button
                type="button"
                className={styles.iconButton}
                onClick={closePanel}
                aria-label="Close the assistant"
                title="Close"
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div
            className={styles.messages}
            ref={messagesRef}
            role="log"
            aria-live="polite"
            aria-label="Conversation with the Draxvane assistant"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.messageRow} ${
                  message.role === "user" ? styles.userRow : styles.assistantRow
                }`}
              >
                {message.role === "assistant" && (
                  <span className={styles.messageAvatar} aria-hidden="true">
                    <SparkleIcon />
                  </span>
                )}
                <div className={styles.bubbleWrap}>
                  <div
                    className={`${styles.bubble} ${message.failed ? styles.failedBubble : ""}`}
                  >
                    {message.content ? formatMessage(message.content) : <TypingDots />}
                  </div>
                  {message.content && formatTime(message.createdAt) ? (
                    <span className={styles.meta}>{formatTime(message.createdAt)}</span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {showQuickPrompts && (
            <div className={styles.quickPrompts} aria-label="Suggested questions">
              {QUICK_PROMPTS.map((prompt) => (
                <button key={prompt} type="button" onClick={() => void send(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {error && <p className={styles.errorNote} role="status">{error}</p>}

          <form className={styles.composer} onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault();
                  if (!streaming) void send(input);
                }
              }}
              rows={1}
              maxLength={1500}
              placeholder="Ask about services, pricing, timelines, or your project..."
              aria-label="Your message"
            />
            <button
              type="submit"
              className={styles.send}
              disabled={!streaming && !input.trim()}
              aria-label={streaming ? "Stop the response" : "Send message"}
            >
              {streaming ? <StopIcon /> : <SendIcon />}
            </button>
          </form>

          <div className={styles.footer}>
            <span>AI assistant · may make mistakes</span>
            <div className={styles.footerLinks}>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <Link href={bookingUrl} onClick={closePanel}>
                Book a call
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
