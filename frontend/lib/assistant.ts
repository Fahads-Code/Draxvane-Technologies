import { buildGroundedAssistantPrompt } from "./siteKnowledge";

/**
 * The model used by /api/chat. Groq's free plan is the most practical
 * zero-cost option for a public site: 30 requests/minute and 1,000/day.
 * Override with GROQ_MODEL if you want to try another Groq model.
 */
export const assistantModel =
  process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-120b";

export { buildGroundedAssistantPrompt };

const ROMAN_URDU_MARKERS =
  /\b(aap|ap|kya|kaise|kaisay|kitna|kitne|hain|hai|nahi|nah|chahiye|batao|bata|dein|de|kaunsi|kaun|kahan|kab|acha|theek|bhai|karna|karo|mein|aur|ya)\b/gi;

/**
 * A per-turn reinforcement. Models often drift into Urdu script when the
 * prompt is mostly English, so tell the model exactly what this visitor used.
 */
export function languageHintFor(text: string): string {
  if (/[\u0600-\u06FF]/.test(text)) {
    return "The visitor wrote in Urdu script. Reply in Urdu script.";
  }

  const matches = text.match(ROMAN_URDU_MARKERS);
  if (matches && matches.length >= 2) {
    return "The visitor wrote in Roman Urdu (Urdu words in Latin letters). Reply in Roman Urdu using Latin letters only. Do not switch to Urdu script.";
  }

  return "Reply in the same language and script the visitor used.";
}
