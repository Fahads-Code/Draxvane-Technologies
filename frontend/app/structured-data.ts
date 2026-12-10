import { socialProfiles } from "../lib/social";
import { defaultDescription, siteName, siteUrl } from "./seo";

type Schema = Record<string, unknown>;

// People are declared once, site-wide, so search engines can tie the founder
// and CEO names to the Draxvane Technologies organisation.
function person(id: string, name: string, jobTitle: string): Schema {
  return {
    "@type": "Person",
    "@id": `${siteUrl}/about#${id}`,
    name,
    jobTitle,
    url: `${siteUrl}/about`,
    worksFor: { "@id": `${siteUrl}/#organization` },
  };
}

const founder = person("fahad-mehmood", "Fahad Mehmood", "Founder");
const ceo = person("zara-saleem", "Zara Saleem", "CEO");
const teamMembers = [
  person("muneeb-mushtaq", "Muneeb Mushtaq", "Co-founder"),
  person("syed-abdul-babar", "Syed Abdul Babar", "Co-founder"),
  person("esha-wajahat", "Esha Wajahat", "Team Lead, WordPress & Shopify Developer"),
  person("anila-bashir", "Anila Bashir", "WordPress & Shopify Developer"),
];

const organization: Schema = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#logo`,
    url: `${siteUrl}/draxvane-logo.webp`,
    width: 1600,
    height: 287,
  },
  email: "hello@draxvane.com",
  description: defaultDescription,
  founder: { "@id": `${siteUrl}/about#fahad-mehmood` },
  employee: [
    { "@id": `${siteUrl}/about#zara-saleem` },
    { "@id": `${siteUrl}/about#muneeb-mushtaq` },
    { "@id": `${siteUrl}/about#syed-abdul-babar` },
    { "@id": `${siteUrl}/about#esha-wajahat` },
    { "@id": `${siteUrl}/about#anila-bashir` },
  ],
  sameAs: socialProfiles.map((profile) => profile.url),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@draxvane.com",
      availableLanguage: ["English", "Urdu"],
    },
  ],
};

const website: Schema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#organization` },
};

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [organization, website, founder, ceo, ...teamMembers],
};

type PageSchema = {
  path: string;
  name: string;
  description: string;
  type?: string;
  contactEmail?: string;
  /** Extra nodes (Service, FAQPage, ItemList...) merged into the page graph. */
  extra?: Schema | (Schema | null)[];
};

export function pageSchema({
  path,
  name,
  description,
  type = "WebPage",
  contactEmail,
  extra,
}: PageSchema) {
  const url = new URL(path, siteUrl).toString();
  const graph: Schema[] = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ];

  if (contactEmail) {
    graph.push({
      "@type": "ContactPoint",
      contactType: "customer service",
      email: contactEmail,
      availableLanguage: ["English", "Urdu"],
    });
  }

  if (extra) {
    const extras = (Array.isArray(extra) ? extra : [extra]).filter(
      (node): node is Schema => Boolean(node),
    );
    graph.push(...extras);
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

type ServiceSchemaInput = {
  slug: string;
  title: string;
  description: string;
  heroImage: string;
};

export function serviceSchema({
  slug,
  title,
  description,
  heroImage,
}: ServiceSchemaInput): Schema {
  const url = new URL(`/services/${slug}`, siteUrl).toString();
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: title,
    description,
    url,
    image: new URL(heroImage, siteUrl).toString(),
    provider: { "@id": `${siteUrl}/#organization` },
  };
}

export function faqSchema(
  path: string,
  faqs: { question: string; answer: string }[],
): Schema | null {
  if (!faqs.length) return null;
  const url = new URL(path, siteUrl).toString();
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

type ProjectSchemaInput = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  thumb: string;
};

export function projectListSchema(
  path: string,
  projects: ProjectSchemaInput[],
): Schema {
  const url = new URL(path, siteUrl).toString();
  return {
    "@type": "ItemList",
    "@id": `${url}#projects`,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${url}#${project.slug}`,
      name: project.title,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: `${project.category}. ${project.summary}`,
        image: new URL(project.thumb, siteUrl).toString(),
        url: `${url}#${project.slug}`,
      },
    })),
  };
}
