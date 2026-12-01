/**
 * Content for the standalone service detail pages.
 * Every service listed here has a live /services/[slug] page.
 */

export type ServiceIconName =
  | "grid"
  | "layers"
  | "flow"
  | "spark"
  | "chat"
  | "file"
  | "plug";

export type ServiceDetail = {
  slug: string;
  number: string;
  title: string;
  ctaLabel: string;
  seoTitle: string;
  description: string;
  ogTitle: string;
  ogSubtitle: string;
  ogKicker: string;
  heroHeadline: string;
  heroSupport: string;
  heroImage: string;
  /** One-line description used in navigation menus. */
  summary: string;
  /** Situations where this service is the right fit. */
  idealFor: string[];
  /** Concrete things the client walks away with. */
  outcomes: string[];
  capabilities: {
    icon: ServiceIconName;
    title: string;
    description: string;
  }[];
  caseStudies: string[];
  faqs: { question: string; answer: string }[];
};

/** Live business number used for every WhatsApp link. */
export const whatsappNumber = "923102435444";
export const bookingUrl = "/book";

export function whatsappUrl(serviceName?: string): string {
  const body = serviceName
    ? `I came across your *${serviceName}* page and would like to discuss a potential project in this area.`
    : "I visited your website and would like to discuss a potential project.";
  const text = `*Hello Draxvane Technologies,*\n\n${body}\n\n*Next step:* Kindly share a convenient time for a brief consultation.\n\nThank you.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const processSteps = [
  {
    number: "01",
    title: "Tell us what you need",
    description: "We listen, ask the right questions, and agree on what a good result looks like.",
  },
  {
    number: "02",
    title: "Shape the right plan",
    description: "We match the scope to the right specialists, priorities, and budget.",
  },
  {
    number: "03",
    title: "Do the work",
    description: "Our team creates, builds, organizes, and checks every deliverable with care.",
  },
  {
    number: "04",
    title: "Keep things moving",
    description: "Get clear handover and ongoing support as your needs grow or change.",
  },
];

const supportFaq = (service: string): { question: string; answer: string }[] => [
  {
    question: "How does pricing work?",
    answer:
      `The price depends on the scope of your ${service}, what needs to be built, and the level of support you want afterwards. Tell us what you need and we will prepare a free quote.`,
  },
  {
    question: "How long will it take?",
    answer:
      "The timeline depends on the scope. After an initial conversation we agree on the stages and share a clear schedule before work starts.",
  },
  {
    question: "Do you support the work after delivery?",
    answer:
      "Yes. Handover and ongoing support are part of how we work. We agree the support period and what is covered in the project plan.",
  },
  {
    question: "What about revisions?",
    answer:
      "We agree the number of revision rounds at the start, along with what each round covers, so expectations are clear on both sides.",
  },
];

export const services: ServiceDetail[] = [
  {
    slug: "custom-software",
    number: "01",
    title: "Custom software",
    ctaLabel: "custom software",
    seoTitle: "Custom Software Development | Draxvane Technologies",
    description:
      "Web platforms, business management systems and internal tools built around the way your business actually works.",
    ogTitle: "Custom software",
    ogSubtitle: "Built around your workflow",
    ogKicker: "SERVICES",
    heroHeadline: "Your workflow is unique. Your software should be too.",
    heroSupport:
      "When off-the-shelf tools do not fit, we build the platform your team actually needs — from first conversation to launch and beyond.",
    heroImage: "/images/services/custom-software.webp",
    capabilities: [
      { icon: "grid", title: "Web platforms", description: "Browser-based platforms your team can use from anywhere." },
      { icon: "layers", title: "Business management systems", description: "Bring daily work out of scattered spreadsheets and into one system." },
      { icon: "flow", title: "CRM and ERP solutions", description: "Connect customers, orders, stock and finance around your process." },
      { icon: "spark", title: "Dashboards", description: "Clear views of the numbers you need to make decisions quickly." },
      { icon: "grid", title: "Internal tools", description: "Focused tools that remove repetitive steps from your team's day." },
      { icon: "plug", title: "API integrations", description: "Connect the tools you already use so data moves without manual copying." },
    ],
    caseStudies: ["luxury-stay-hms"],
    faqs: supportFaq("custom software project"),
    summary: "Platforms, tools and systems built around your workflow",
    idealFor: [
      "Your team works around rigid software instead of with it",
      "Daily work is spread across spreadsheets, chats and separate tools",
      "You need one system that can grow with your process",
    ],
    outcomes: [
      "A system shaped around how your team actually works",
      "The tools you already use, connected and in sync",
      "Clear dashboards in place of manual status updates",
      "Documentation, handover and support after launch",
    ],
  },
  {
    slug: "websites-ecommerce",
    number: "02",
    title: "Websites & e-commerce",
    ctaLabel: "website",
    seoTitle: "Websites & E-commerce | Draxvane Technologies",
    description:
      "Clear, fast websites and online stores that explain your offer and make it easy for customers to buy.",
    ogTitle: "Websites & e-commerce",
    ogSubtitle: "Clear websites, easier buying",
    ogKicker: "SERVICES",
    heroHeadline: "A website that explains your work — and makes buying easy.",
    heroSupport:
      "From a single landing page to a full online store, we build sites that are simple to navigate, quick to load and straightforward to manage.",
    heroImage: "/images/services/websites-ecommerce.webp",
    capabilities: [
      { icon: "grid", title: "Corporate websites", description: "A clear home for your services, expertise and contact details." },
      { icon: "spark", title: "Landing pages", description: "Focused pages built around one offer and one clear next step." },
      { icon: "layers", title: "Portfolio sites", description: "Show your work in a way that is easy to browse and understand." },
      { icon: "file", title: "News and publishing", description: "Templates that keep articles and updates consistent as you grow." },
      { icon: "grid", title: "Online stores", description: "Product pages, carts and checkout flows that keep buying simple." },
      { icon: "plug", title: "B2B and booking platforms", description: "Enquiry, quote or booking journeys shaped around how you sell." },
    ],
    caseStudies: ["precog-safety"],
    faqs: supportFaq("website or online store"),
    summary: "Clear websites and online stores that make buying easy",
    idealFor: [
      "Your site does not explain what you do clearly",
      "Customers struggle to find information or complete a purchase",
      "You need a site your own team can update without a developer",
    ],
    outcomes: [
      "A fast, easy-to-navigate website or store",
      "Pages that explain your offer and build trust",
      "A simple enquiry, booking or checkout journey",
      "Training and support for day-to-day updates",
    ],
  },
  {
    slug: "wordpress-shopify",
    number: "03",
    title: "WordPress & Shopify",
    ctaLabel: "store",
    seoTitle: "WordPress & Shopify Development | Draxvane Technologies",
    description:
      "Custom WordPress sites and Shopify stores built to show your brand clearly and make online selling straightforward.",
    ogTitle: "WordPress & Shopify",
    ogSubtitle: "Sites and stores that are easy to run",
    ogKicker: "SERVICES",
    heroHeadline: "A site your team can update — and a store your customers can trust.",
    heroSupport:
      "We build WordPress websites and Shopify stores around your catalogue and your workflow, so day-to-day changes stay simple and buying stays easy.",
    heroImage: "/images/services/wordpress-shopify.webp",
    capabilities: [
      { icon: "grid", title: "Custom WordPress themes", description: "Designs built to match your brand and stay consistent across pages." },
      { icon: "layers", title: "WooCommerce stores", description: "Product, cart and checkout flows set up for straightforward selling." },
      { icon: "spark", title: "Shopify theme development", description: "Themes adjusted to fit your catalogue and the way you present products." },
      { icon: "file", title: "Product catalogs", description: "Categories, variants and descriptions organised so customers can browse quickly." },
      { icon: "plug", title: "Payments and shipping", description: "Payment methods and delivery rules connected to your store." },
      { icon: "flow", title: "Store migration", description: "Move products and content across with less disruption to your customers." },
    ],
    caseStudies: [],
    faqs: supportFaq("WordPress or Shopify project"),
    summary: "WordPress sites and Shopify stores that are easy to run",
    idealFor: [
      "Your current site is slow, dated or hard to edit",
      "Your catalogue has outgrown a simple template",
      "You want to sell online without a complex setup",
    ],
    outcomes: [
      "A WordPress site or Shopify store built around your brand",
      "Product, cart and checkout flows that are simple to use",
      "Payments and shipping connected from day one",
      "A team that can add products and content with confidence",
    ],
  },
  {
    slug: "mobile-apps",
    number: "04",
    title: "Mobile apps",
    ctaLabel: "mobile app",
    seoTitle: "iOS & Android App Development | Draxvane Technologies",
    description:
      "Useful iOS and Android apps, from first prototype through launch and ongoing improvements.",
    ogTitle: "Mobile apps",
    ogSubtitle: "Built for the phone in their hand",
    ogKicker: "SERVICES",
    heroHeadline: "An app people will actually keep using.",
    heroSupport:
      "We shape mobile products around real tasks — clear screens, smooth flows and releases that keep getting better after launch.",
    heroImage: "/images/services/mobile-apps.webp",
    capabilities: [
      { icon: "grid", title: "iOS applications", description: "Native-feeling experiences shaped around iOS conventions." },
      { icon: "grid", title: "Android applications", description: "Apps built for Android devices and the way people use them." },
      { icon: "layers", title: "Cross-platform apps", description: "One product that works across both platforms without duplicated work." },
      { icon: "spark", title: "MVP development", description: "A focused first release that proves the idea before a wider build." },
      { icon: "flow", title: "App UI/UX", description: "Screens and journeys designed around the task in hand." },
      { icon: "plug", title: "Maintenance and updates", description: "Fixes and new versions that keep the app useful over time." },
    ],
    caseStudies: ["ride-booking", "sustainable-living-app", "munshi-ai"],
    faqs: supportFaq("mobile app"),
    summary: "Useful iOS and Android apps people keep using",
    idealFor: [
      "You have an idea that needs a focused first release",
      "A manual process needs to work in the field or on the move",
      "Your current app is hard to use or expensive to maintain",
    ],
    outcomes: [
      "A clear app people can use without instruction",
      "A first release built around the most important tasks",
      "Smooth flows designed for iOS and Android",
      "Updates and support after launch",
    ],
  },
  {
    slug: "game-development",
    number: "05",
    title: "Game development",
    ctaLabel: "game",
    seoTitle: "Game Development | Draxvane Technologies",
    description:
      "Playable 2D and 3D game experiences, from prototype and art through production support.",
    ogTitle: "Game development",
    ogSubtitle: "Playable ideas, carefully built",
    ogKicker: "SERVICES",
    heroHeadline: "Bring the game idea to life — and make it playable.",
    heroSupport:
      "We help turn a concept into something people can play, with the right mix of design, development, art and production support.",
    heroImage: "/images/services/game-development.webp",
    capabilities: [
      { icon: "grid", title: "2D and 3D games", description: "Games built for the style and scale of your idea." },
      { icon: "grid", title: "Mobile games", description: "Play experiences shaped for touch screens and short sessions." },
      { icon: "layers", title: "Browser games", description: "Games that run in the browser without a download." },
      { icon: "spark", title: "Game UI", description: "Menus, HUDs and screens that keep play clear." },
      { icon: "file", title: "Character and world art", description: "Art that gives your game a consistent visual language." },
      { icon: "flow", title: "Prototype to launch", description: "A path from the first playable build to release." },
    ],
    caseStudies: [],
    faqs: supportFaq("game project"),
    summary: "Playable 2D and 3D games, carefully built",
    idealFor: [
      "You have a game idea but no playable build yet",
      "You need design, art and development in one place",
      "You want to test an idea before a full production build",
    ],
    outcomes: [
      "A playable prototype you can put in people's hands",
      "Consistent art and interface for your game world",
      "A clear path from first build to release",
      "Production support when the scope grows",
    ],
  },
  {
    slug: "graphic-design",
    number: "06",
    title: "Graphic design & branding",
    ctaLabel: "brand",
    seoTitle: "Graphic Design & Branding | Draxvane Technologies",
    description:
      "Visual identities and creative assets that keep your brand consistent across product, marketing and campaigns.",
    ogTitle: "Graphic design & branding",
    ogSubtitle: "One clear look, everywhere",
    ogKicker: "SERVICES",
    heroHeadline: "A brand that looks like you — wherever people meet it.",
    heroSupport:
      "From the first logo to the last campaign asset, we build a visual language your team can use with confidence.",
    heroImage: "/images/services/graphic-design.webp",
    capabilities: [
      { icon: "spark", title: "Logo and identity", description: "A recognisable mark and the thinking behind it." },
      { icon: "file", title: "Brand guidelines", description: "Rules for colour, type and usage that keep work consistent." },
      { icon: "grid", title: "Social media assets", description: "Templates and posts shaped for each platform." },
      { icon: "layers", title: "Marketing creatives", description: "Campaign visuals that carry one clear message." },
      { icon: "grid", title: "Packaging design", description: "Packaging that works on the shelf and in the hand." },
      { icon: "chat", title: "Presentation design", description: "Decks that make your story easy to follow." },
    ],
    caseStudies: [],
    faqs: supportFaq("branding or design project"),
    summary: "One clear look, everywhere your brand appears",
    idealFor: [
      "Your brand looks different on every channel",
      "You are launching or refreshing your identity",
      "Your team needs assets it can use without guesswork",
    ],
    outcomes: [
      "A recognisable identity with clear usage rules",
      "Templates for social, marketing and presentations",
      "Assets that stay consistent as your business grows",
      "Guidelines your whole team can follow",
    ],
  },
  {
    slug: "ai-automation",
    number: "07",
    title: "AI & automation",
    ctaLabel: "automation",
    seoTitle: "AI & Automation | Draxvane Technologies",
    description:
      "Practical AI assistants, chatbots and workflow automation that reduce repetitive work across your tools.",
    ogTitle: "AI & automation",
    ogSubtitle: "Less repeat work, more progress",
    ogKicker: "SERVICES",
    heroHeadline: "Repeat work should not take up your team's day.",
    heroSupport:
      "We connect the tools you already use and apply AI where it genuinely helps — so routine steps happen in the background and people focus on the work that matters.",
    heroImage: "/images/services/ai-automation.webp",
    capabilities: [
      { icon: "spark", title: "AI agents", description: "Help with defined tasks using your own information and rules." },
      { icon: "flow", title: "Workflow automation", description: "Connect steps across tools so work moves without manual hand-offs." },
      { icon: "chat", title: "Chatbots", description: "Answer common questions and collect the right details before a hand-off." },
      { icon: "file", title: "Document processing", description: "Turn documents and notes into structured information your team can use." },
      { icon: "plug", title: "CRM integrations", description: "Keep records and customer data in sync across your systems." },
      { icon: "layers", title: "Custom API workflows", description: "Connect services that do not normally talk to each other." },
    ],
    caseStudies: ["munshi-ai", "ai-interview-report-generator"],
    faqs: supportFaq("AI or automation project"),
    summary: "Practical AI and automation that reduce repeat work",
    idealFor: [
      "Your team repeats the same steps across different tools",
      "Useful information is trapped in documents and inboxes",
      "You want AI applied to a real task, not a trend",
    ],
    outcomes: [
      "Workflows that move without manual hand-offs",
      "An assistant or chatbot shaped around your own information",
      "Documents turned into structured, usable records",
      "Integrations that keep your systems in sync",
    ],
  },
  {
    slug: "ai-media",
    number: "08",
    title: "AI pictures & videos",
    ctaLabel: "visuals",
    seoTitle: "AI Images & Video Production | Draxvane Technologies",
    description:
      "AI-made images and short videos shaped to your brand, then edited until they look right.",
    ogTitle: "AI pictures & videos",
    ogSubtitle: "Fast visuals, edited with care",
    ogKicker: "SERVICES",
    heroHeadline: "Fresh visuals without a full production shoot.",
    heroSupport:
      "We create AI-assisted images and short videos for products, posts and campaigns, then refine each one so it fits your brand.",
    heroImage: "/images/services/ai-media.webp",
    capabilities: [
      { icon: "spark", title: "AI product photos", description: "Product visuals ready for listings, posts and pages." },
      { icon: "grid", title: "Campaign and social visuals", description: "Images shaped for the channel they will appear on." },
      { icon: "layers", title: "Brand-consistent image styles", description: "A repeatable look so new assets still feel like you." },
      { icon: "chat", title: "Short promotional videos", description: "Short clips that explain an offer quickly." },
      { icon: "file", title: "Scripts and storyboards", description: "The words and frames planned before production starts." },
      { icon: "plug", title: "Editing and ready exports", description: "Final crops, edits and files sized for where you will publish." },
    ],
    caseStudies: [],
    faqs: supportFaq("AI image or video project"),
    summary: "Fast AI visuals, edited until they fit your brand",
    idealFor: [
      "You need fresh visuals without a full production shoot",
      "Product images or campaign assets are holding you back",
      "You want a repeatable look across all your content",
    ],
    outcomes: [
      "Images and short videos ready for your channels",
      "A look your audience recognises as yours",
      "Scripts and storyboards before production begins",
      "Final files cropped, edited and sized for publishing",
    ],
  },
  {
    slug: "data-operations",
    number: "09",
    title: "Data entry & digital operations",
    ctaLabel: "data operations",
    seoTitle: "Data Entry & Digital Operations | Draxvane Technologies",
    description:
      "Accurate, organised support for the detail-heavy work that keeps a digital business moving.",
    ogTitle: "Data entry & digital operations",
    ogSubtitle: "The details, kept in order",
    ogKicker: "SERVICES",
    heroHeadline: "The detail-heavy work, handled properly.",
    heroSupport:
      "We take care of the entries, cleanups and uploads that slow your team down, with checks that keep your records reliable.",
    heroImage: "/images/services/data-operations.webp",
    capabilities: [
      { icon: "file", title: "Data entry", description: "Records added accurately and in the format you use." },
      { icon: "spark", title: "Data cleanup", description: "Duplicates and gaps found and corrected before they cause problems." },
      { icon: "grid", title: "Spreadsheet management", description: "Sheets organised so the numbers are easy to read and use." },
      { icon: "layers", title: "Product uploads", description: "Catalogue items added with the right details and images." },
      { icon: "plug", title: "CRM data support", description: "Customer records kept consistent across your tools." },
      { icon: "flow", title: "Reporting and validation", description: "Regular checks and simple reports you can act on." },
    ],
    caseStudies: [],
    faqs: supportFaq("data operations project"),
    summary: "Accurate support for detail-heavy digital work",
    idealFor: [
      "Records and spreadsheets have got out of hand",
      "Product uploads or data cleanups keep getting delayed",
      "You need reliable information without adding headcount",
    ],
    outcomes: [
      "Entries added accurately in the format you use",
      "Clean, organised records you can rely on",
      "Catalogues and customer data kept up to date",
      "Regular checks and simple reports you can act on",
    ],
  },
  {
    slug: "digital-marketing",
    number: "10",
    title: "Content & digital marketing",
    ctaLabel: "content",
    seoTitle: "Content & Digital Marketing | Draxvane Technologies",
    description:
      "Consistent content and campaign support that helps your business reach the right people.",
    ogTitle: "Content & digital marketing",
    ogSubtitle: "Show up clearly, consistently",
    ogKicker: "SERVICES",
    heroHeadline: "Useful content, shared consistently.",
    heroSupport:
      "We help you explain what you do in words and visuals your audience understands, then keep it moving across the channels that matter.",
    heroImage: "/images/services/digital-marketing.webp",
    capabilities: [
      { icon: "file", title: "SEO content", description: "Pages and articles written around what people actually search for." },
      { icon: "grid", title: "Social media content", description: "Posts and assets that fit each platform and your voice." },
      { icon: "flow", title: "Campaign planning", description: "A clear plan for what goes out, when and why." },
      { icon: "chat", title: "Email marketing", description: "Messages that stay useful from subject line to sign-off." },
      { icon: "spark", title: "Ad creative", description: "Visuals and copy shaped for the space they will run in." },
      { icon: "layers", title: "Performance reporting", description: "Simple views of what worked and what to change next." },
    ],
    caseStudies: [],
    faqs: supportFaq("content or digital marketing project"),
    summary: "Consistent content that reaches the right people",
    idealFor: [
      "You know what you do but struggle to explain it",
      "Your content is inconsistent or stops and starts",
      "You need a plan for what goes out and why",
    ],
    outcomes: [
      "Content written around what your audience looks for",
      "Posts and assets shaped for each channel",
      "A clear campaign plan and schedule",
      "Simple reporting on what worked and what to change",
    ],
  },
];

export function getService(slug: string): ServiceDetail | undefined {
  return services.find((service) => service.slug === slug);
}