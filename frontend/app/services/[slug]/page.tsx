import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeaderNavigation from "../../../components/HeaderNavigation";
import JsonLd from "../../../components/JsonLd";
import SiteFooter from "../../../components/SiteFooter";
import { projects, type Project } from "../../../lib/projects";
import {
  bookingUrl,
  getService,
  processSteps,
  services,
  whatsappUrl,
  type ServiceIconName,
} from "../../../lib/services";
import { createMetadata } from "../../seo";
import { pageSchema } from "../../structured-data";
import "./service-page.css";

type PageProps = { params: Promise<{ slug: string }> };

const proofCopy: Record<string, { problem: string; solution: string }> = {
  "luxury-stay-hms": {
    problem: "Rooms, guests, bookings, housekeeping and billing were tracked across separate tools.",
    solution: "One system brings reservations, guest records, staff tasks and reporting together.",
  },
  "munshi-ai": {
    problem: "Shopkeepers wrote entries in a register and prepared bills by hand.",
    solution: "Speak a sale, and the app records it, updates stock and sends the bill to the customer.",
  },
  "precog-safety": {
    problem: "A broad consulting offer and four AI tools needed one clear place to live.",
    solution: "A responsive site organised around services, industries and insights, with the AI Safety Suite built in.",
  },
  "ai-interview-report-generator": {
    problem: "Interview write-ups meant pulling the same points into a report every time.",
    solution: "Notes and transcripts become a consistent report with key points, quotes and follow-ups.",
  },
  "ride-booking": {
    problem: "Customers were switching between calls, messages and cash to arrange a ride.",
    solution: "One app handles requests, fare details, driver assignment and live trip status.",
  },
  "sustainable-living-app": {
    problem: "Sustainable living felt like a long list of rules that were hard to keep up with.",
    solution: "The app logs everyday choices and shows the small improvements that add up over time.",
  },
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return createMetadata({ title: "Service not found", path: `/services/${slug}` });
  }
  return createMetadata({
    title: service.seoTitle,
    description: service.description,
    path: `/services/${slug}`,
    ogTitle: service.ogTitle,
    ogSubtitle: service.ogSubtitle,
    ogKicker: service.ogKicker,
  });
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-icon-diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
      <path d="M12.04 2a9.96 9.96 0 0 0-8.57 15.04L2 22l5.09-1.34A9.96 9.96 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.03.79.81-2.95-.19-.3a8.18 8.18 0 1 1 6.89 3.78h-.01Zm4.48-6.13c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.13-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.02-.37-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.15-.45.1-.67.22-.22.49-.56.6-.82.12-.25.08-.46-.04-.67-.12-.2-.55-1.32-.75-1.8-.2-.48-.4-.41-.55-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02s.87 2.34.99 2.5c.12.16 1.71 2.61 4.15 3.65.58.25 1.03.4 1.39.52.58.18 1.11.15 1.54.09.47-.07 1.4-.57 1.6-1.12.2-.55.2-1.03.14-1.13-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function CapabilityIcon({ name }: { name: ServiceIconName }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "grid":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </svg>
      );
    case "flow":
      return (
        <svg {...common}>
          <circle cx="5" cy="6" r="2" />
          <circle cx="19" cy="12" r="2" />
          <circle cx="5" cy="18" r="2" />
          <path d="M7 6h5a5 5 0 0 1 5 4M7 18h5a5 5 0 0 0 5-4" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.8 8.8 0 0 1-3.2-.6L4 20l1.5-4.3A7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />
        </svg>
      );
    case "file":
      return (
        <svg {...common}>
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9l-6-7Z" />
          <path d="M14 3v7h6M8 14h8M8 17h6" />
        </svg>
      );
    case "plug":
      return (
        <svg {...common}>
          <path d="M9 15 6.5 17.5a3 3 0 0 1-4-4L6 10a3 3 0 0 1 4 0" />
          <path d="m15 9 2.5-2.5a3 3 0 0 0-4-4L11 6a3 3 0 0 0 0 4" />
          <path d="m8 16 8-8" />
        </svg>
      );
  }
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const proofProjects = service.caseStudies
    .map((projectSlug) => projects.find((project) => project.slug === projectSlug))
    .filter((project): project is Project => Boolean(project));
  const whatsappLink = whatsappUrl(service.title);

  return (
    <main className="service-page">
      <JsonLd
        data={pageSchema({
          path: `/services/${slug}`,
          name: service.title,
          description: service.description,
        })}
      />

      <header className="site-header">
        <Link className="brand" href="/" aria-label="Draxvane Technologies home">
          <span className="brand-mark">
            <Image
              src="/draxvane-logo.webp"
              alt="Draxvane Technologies"
              width={2090}
              height={375}
              sizes="(max-width: 700px) 172px, 210px"
              decoding="sync"
              loading="eager"
              fetchPriority="high"
            />
          </span>
        </Link>
        <HeaderNavigation />
      </header>

      <div className="section-shell">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="divider" aria-hidden="true">/</span>
          <Link href="/services">Services</Link>
          <span className="divider" aria-hidden="true">/</span>
          <span aria-current="page">{service.title}</span>
        </nav>

        <section className="service-hero" aria-labelledby="service-page-title">
          <div className="service-hero-bg">
            <Image
              src={service.heroImage}
              alt={service.heroImageAlt}
              fill
              sizes="100vw"
              preload
              decoding="sync"
            />
          </div>
          <div className="service-hero-content">
            <div className="eyebrow"><span className="eyebrow-line" /> {service.title}</div>
            <h1 id="service-page-title">{service.heroHeadline}</h1>
            <p className="service-hero-support">{service.heroSupport}</p>
            <div className="service-hero-actions">
              <a className="button button-primary service-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
              <Link className="button service-button-outline" href={bookingUrl}>
                Book a free consultation <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section className="service-section" aria-labelledby="what-we-build-title">
          <div className="eyebrow"><span className="eyebrow-line" /> What we build</div>
          <h2 id="what-we-build-title">The work we can take on for you.</h2>
          <p className="service-section-lead">
            Each project is shaped around your actual needs. These are the common pieces we put together.
          </p>
          <div className="service-capabilities">
            {service.capabilities.map((capability) => (
              <article className="service-capability" key={capability.title}>
                <span className="service-capability-icon"><CapabilityIcon name={capability.icon} /></span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
        </section>

        {proofProjects.length > 0 ? (
          <section className="service-section" aria-labelledby="service-proof-title">
            <div className="eyebrow"><span className="eyebrow-line" /> Proof of work</div>
            <h2 id="service-proof-title">Projects that show how we work.</h2>
            <p className="service-section-lead">
              Real work from our portfolio, with the problem and what we built in response.
            </p>
            <div className="service-proof-list">
              {proofProjects.map((project) => {
                const copy = proofCopy[project.slug];
                return (
                  <article className="service-proof-card" key={project.slug} id={project.slug}>
                    <div className="service-proof-frame">
                      <div className="service-proof-bar" aria-hidden="true">
                        <i /><i /><i />
                        <span>draxvane.com/work</span>
                      </div>
                      <div className="service-proof-shot">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(max-width: 860px) 100vw, 55vw"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="service-proof-copy">
                      <span className="service-proof-tag">{project.category}</span>
                      <h3>{project.title}</h3>
                      <dl>
                        <div>
                          <dt>Problem</dt>
                          <dd>{copy?.problem ?? project.summary}</dd>
                        </div>
                        <div>
                          <dt>What we did</dt>
                          <dd>{copy?.solution ?? project.summary}</dd>
                        </div>
                      </dl>
                      <Link className="text-link" href={`/work#${project.slug}`}>
                        View case study <ArrowIcon />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="service-section" aria-labelledby="service-proof-title">
            <div className="eyebrow"><span className="eyebrow-line" /> Proof of work</div>
            <h2 id="service-proof-title">Examples, on request.</h2>
            <p className="service-section-lead">
              We have not published a case study for this service yet. Ask us and we will share relevant work and a free quote for your project.
            </p>
            <div className="service-proof-note">
              <a className="text-link" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Ask for examples on WhatsApp <ArrowIcon />
              </a>
            </div>
          </section>
        )}

        <section className="service-section" aria-labelledby="service-process-title">
          <div className="eyebrow"><span className="eyebrow-line" /> How we work</div>
          <h2 id="service-process-title">Simple from the first message.</h2>
          <p className="service-section-lead">The same four steps we follow across every project.</p>
          <div className="service-steps">
            {processSteps.map((step) => (
              <article className="service-step" key={step.number}>
                <span className="service-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="service-section" aria-labelledby="service-faq-title">
          <div className="eyebrow"><span className="eyebrow-line" /> Questions</div>
          <h2 id="service-faq-title">Good questions, clear answers.</h2>
          <div className="service-faqs">
            {service.faqs.map((faq) => (
              <details className="service-faq" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="service-cta-band" aria-labelledby="service-cta-title">
          <div>
            <h2 id="service-cta-title">Let&rsquo;s talk about your {service.ctaLabel}.</h2>
            <p>Tell us what you need. We will come back with a clear next step and a free quote.</p>
          </div>
          <div className="service-cta-actions">
            <a className="button button-primary service-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
            <Link className="button service-button-outline" href={bookingUrl}>
              Book a free consultation <ArrowIcon />
            </Link>
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
