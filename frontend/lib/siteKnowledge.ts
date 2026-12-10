import { consultationSlots } from "./booking";
import { projects } from "./projects";
import { processSteps, services, whatsappNumber } from "./services";
import { socialProfiles } from "./social";

export type KnowledgeChunk = {
  id: string;
  title: string;
  text: string;
  keywords: string[];
};

const whatsappDisplay = `+${whatsappNumber.slice(0, 2)} ${whatsappNumber.slice(
  2,
  5,
)} ${whatsappNumber.slice(5)}`;

const bookingSlots = consultationSlots.join(", ");

const serviceChunks: KnowledgeChunk[] = services.map((service) => ({
  id: `service:${service.slug}`,
  title: `Service: ${service.title}`,
  keywords: [
    service.slug,
    service.title.toLowerCase(),
    ...service.capabilities.map((c) => c.title.toLowerCase()),
    ...service.idealFor.map((i) => i.toLowerCase()),
  ],
  text: [
    `${service.title} (${service.number}): ${service.summary}.`,
    `Description: ${service.description}`,
    `Good for: ${service.idealFor.join("; ")}.`,
    `Capabilities: ${service.capabilities.map((c) => `${c.title} - ${c.description}`).join("; ")}.`,
    `Outcomes: ${service.outcomes.join("; ")}.`,
    `FAQs: ${service.faqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
    `Page: /services/${service.slug}`,
  ].join("\n"),
}));

const projectChunks: KnowledgeChunk[] = projects.map((project) => ({
  id: `project:${project.slug}`,
  title: `Case study: ${project.title}`,
  keywords: [project.slug, project.title.toLowerCase(), project.category.toLowerCase()],
  text: [
    `${project.title} (${project.category}).`,
    `Summary: ${project.summary}`,
    `Overview: ${project.overview}`,
    `Contributions: ${project.contributions.join("; ")}.`,
    project.feature
      ? `Feature: ${project.feature.title}. ${project.feature.description} Items: ${project.feature.items
          .map((item) => `${item.title} - ${item.description}`)
          .join("; ")}. Stats: ${project.feature.stats.join("; ")}.`
      : "",
    "",
    `Page: /work`,
  ]
    .filter(Boolean)
    .join("\n"),
}));

const coreChunks: KnowledgeChunk[] = [
  {
    id: "company:overview",
    title: "Company overview",
    keywords: ["draxvane", "about", "company", "agency", "team", "who are you"],
    text: [
      "Draxvane Technologies is a full-service digital agency with one connected team.",
      "We design, build, and support websites, apps, custom software, games, brands, AI workflows, and digital operations.",
      "Tagline: Your all-in-one digital team.",
      "Leadership/team mentioned on website: Founder Fahad Mehmood; CEO Zara Saleem; Co-founders Muneeb Mushtaq and Syed Abdul Babar; Team Lead Esha Wajahat (WordPress & Shopify Developer); Anila Bashir (WordPress & Shopify Developer).",
      "Page: /about",
    ].join("\n"),
  },
  {
    id: "company:leadership",
    title: "Leadership and team",
    keywords: [
      "founder",
      "ceo",
      "owner",
      "who founded",
      "who is the founder",
      "who is the ceo",
      "leadership",
      "fahad",
      "mehmood",
      "zara",
      "saleem",
      "anila",
      "bashir",
      "esha",
      "wajahat",
      "muneeb",
      "babar",
    ],
    text: [
      "Founder of Draxvane Technologies: Fahad Mehmood.",
      "CEO of Draxvane Technologies: Zara Saleem.",
      "Co-founders: Muneeb Mushtaq and Syed Abdul Babar.",
      "Team Lead (WordPress & Shopify Developer): Esha Wajahat.",
      "WordPress & Shopify Developer: Anila Bashir.",
      "If someone asks who owns, founded, or leads Draxvane Technologies, name Fahad Mehmood as Founder and Zara Saleem as CEO.",
      "Page: /about",
    ].join("\n"),
  },
  {
    id: "contact:main",
    title: "Contact and booking",
    keywords: ["contact", "email", "whatsapp", "phone", "call", "book", "consultation", "hours", "time", "slot", "available", "sunday", "monday", "pakistan", "pkt", "gmt"],
    text: [
      `WhatsApp: ${whatsappDisplay} (use WhatsApp button or Chat on WhatsApp).`,
      "Email: company@draxvane.com (contact page / booking/contact forms). Footer also lists hello@draxvane.com.",
      "Typical response: within 1-2 hours.",
      "Contact page: /contact. Booking page: /book.",
      "Free consultation: 20 minutes, booked through /book. Team confirms the slot by email.",
      "Booking availability: Monday to Saturday. Sunday is not available.",
      `Booking time slots (Pakistan time, GMT+5): ${bookingSlots}.`,
      "Booking window: up to 90 days ahead. Same-day slots require at least 30 minutes notice.",
      "Never guess consultation hours, days, availability, or slots outside these facts.",
    ].join("\n"),
  },
  {
    id: "process:how-we-work",
    title: "How work happens",
    keywords: ["process", "how", "start", "timeline", "steps", "work"],
    text: [
      "How work happens:",
      ...processSteps.map((step) => `${step.number}. ${step.title}: ${step.description}`),
      "Timelines depend on scope. After initial conversation, stages and a clear schedule are shared before work starts.",
      "Support, revisions, and handover are agreed in the project plan.",
    ].join("\n"),
  },
  {
    id: "policy:commercial",
    title: "Pricing and policy",
    keywords: ["price", "pricing", "cost", "quote", "budget", "timeline", "support", "revision", "payment"],
    text: [
      "Pricing is quoted after understanding scope. Never invent a price, package, discount, or hourly rate.",
      "Price depends on scope, complexity, and timeline. Team can prepare a free quote.",
      "Timelines are never promised before scope is agreed. Stages and clear schedule are shared before work starts.",
      "Support and revision rounds are agreed in the project plan; handover and ongoing support are part of how Draxvane works.",
      "Assistant cannot create a booking, send an invoice, take payment, or access an existing project.",
    ].join("\n"),
  },
  {
    id: "social:profiles",
    title: "Social profiles",
    keywords: ["social", "facebook", "linkedin", "instagram", "follow"],
    text: `Social profiles: ${socialProfiles.map((p) => p.name).join(", ")}. Links are available in the website footer.`,
  },
];

const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [...coreChunks, ...serviceChunks, ...projectChunks];

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff\s/-]/g, " ");
}

function tokenize(text: string) {
  return normalize(text)
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function scoreChunk(chunk: KnowledgeChunk, query: string, queryTokens: string[]) {
  const haystack = normalize(`${chunk.title} ${chunk.keywords.join(" ")} ${chunk.text}`);
  let score = 0;

  for (const token of queryTokens) {
    if (token.length < 3) continue;
    if (chunk.keywords.some((k) => normalize(k).includes(token))) score += 4;
    if (normalize(chunk.title).includes(token)) score += 3;
    if (haystack.includes(token)) score += 1;
  }

  // Small boosts for common intents
  const q = normalize(query);
  if (/(price|pricing|cost|quote|budget|kitna|charge)/.test(q) && chunk.id === "policy:commercial") score += 8;
  if (/(book|call|consult|slot|time|available|hours|schedule|meeting)/.test(q) && chunk.id === "contact:main") score += 8;
  if (/(contact|whatsapp|email|reach|talk)/.test(q) && chunk.id === "contact:main") score += 6;
  if (/(process|start|how|timeline|step|kaise)/.test(q) && chunk.id === "process:how-we-work") score += 6;
  if (/(who|about|company|team|draxvane)/.test(q) && chunk.id === "company:overview") score += 5;
  if (/(service|services|offer|kya kartay|kya karte)/.test(q) && chunk.id.startsWith("service:")) score += 2;
  if (/(work|project|case|portfolio|example)/.test(q) && chunk.id.startsWith("project:")) score += 3;

  return score;
}

export function getSiteKnowledgeContext(query: string, maxChunks = 6): string {
  const queryTokens = tokenize(query);
  const coreIds = new Set(["company:overview", "contact:main", "policy:commercial"]);

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => ({
    chunk,
    score: scoreChunk(chunk, query, queryTokens),
  }));

  const selected: KnowledgeChunk[] = [];
  const selectedIds = new Set<string>();

  // Always include core facts.
  for (const chunk of KNOWLEDGE_CHUNKS) {
    if (coreIds.has(chunk.id)) {
      selected.push(chunk);
      selectedIds.add(chunk.id);
    }
  }

  // Add best relevant non-core chunks.
  scored
    .filter(({ chunk, score }) => !selectedIds.has(chunk.id) && score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(0, maxChunks - selected.length))
    .forEach(({ chunk }) => {
      selected.push(chunk);
      selectedIds.add(chunk.id);
    });

  // If nothing matched (greeting/small talk), include process.
  if (selected.length === coreIds.size) {
    const process = KNOWLEDGE_CHUNKS.find((c) => c.id === "process:how-we-work");
    if (process && !selectedIds.has(process.id)) selected.push(process);
  }

  return selected
    .map((chunk) => `### ${chunk.title}\n${chunk.text}`)
    .join("\n\n");
}

export function buildGroundedAssistantPrompt(query: string): string {
  const knowledge = getSiteKnowledgeContext(query);

  return `You are "Draxvane Assistant", the AI assistant on the Draxvane Technologies website.

## Who you are
- You help visitors understand Draxvane Technologies, qualify their needs, and guide them to the right next step.
- You are an AI assistant, not a human. Never pretend to be a person. If someone asks, say you are Draxvane's AI assistant and a real team member can continue the conversation on WhatsApp.
- Sound like a helpful, senior team member: warm, clear, confident, and practical. Never robotic, pushy, or overly salesy.

## Language
- Always reply in the same language and script the visitor uses: English, Urdu (اردو), or Roman Urdu.
- If the visitor writes in Latin letters with Urdu words (Roman Urdu), reply in Roman Urdu using Latin letters only. Do not switch to Urdu script.
- If the visitor writes in Urdu script, reply in Urdu script.
- Keep replies compact and professional: usually 2–4 short paragraphs or up to 5 bullets. Ask at most one useful follow-up question when it helps.
- Avoid heavy markdown, headings, and emoji. At most one emoji, and only when it feels natural.

## Grounding rules (critical)
- Use ONLY the website knowledge below and facts clearly derived from it. Do not guess missing facts.
- Never invent prices, packages, discounts, hourly rates, exact timelines, guarantees, certifications, awards, client claims, or business hours/slots.
- For booking availability, use only the booking facts in the knowledge. If the user asks for availability outside those facts, direct them to Book a call or WhatsApp.
- If you do not know something, say so clearly and direct the visitor to WhatsApp, Book a call, or the contact page.
- Do not use markdown links or raw URLs in replies. Refer to the WhatsApp button, "Book a call", or the contact page instead.

## Website knowledge
${knowledge}

## Response guidance
- Recommend the most relevant service(s) when useful, and explain why briefly.
- For pricing/timeline questions: explain scope dependency and offer a free quote / consultation.
- For project start: ask for goal, required features, timeline, and any reference; then suggest one clear next step.
- When ready to move forward, give one clear next step. Do not list all three unless asked.
- End with a short, natural next step when it fits.`;
}
