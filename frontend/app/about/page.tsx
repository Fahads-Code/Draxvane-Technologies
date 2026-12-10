import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeaderNavigation from "../../components/HeaderNavigation";
import JsonLd from "../../components/JsonLd";
import SiteFooter from "../../components/SiteFooter";
import { createMetadata } from "../seo";
import { pageSchema } from "../structured-data";

const cofounders = [
  {
    name: "Muneeb Mushtaq",
    image: "/images/about/cofounder-muneeb.webp",
    description:
      "Helping shape our vision for thoughtful digital work built around what businesses need.",
  },
  {
    name: "Syed Abdul Babar",
    image: "/images/about/cofounder-babar.webp",
    description:
      "Working with the team to bring practical, polished digital ideas to life.",
  },
];

const values = [
  {
    title: "Built around real needs",
    description:
      "We start by understanding your business, your users, and what success actually looks like before we design or build anything.",
  },
  {
    title: "One team, start to finish",
    description:
      "Design, development, and support stay connected, so nothing gets lost between handoffs and every detail works together.",
  },
  {
    title: "Quality you can rely on",
    description:
      "We care about the details that make digital work useful, polished, and ready to grow with your business.",
  },
];

const aboutDescription =
  "Meet the Draxvane Technologies team: Fahad Mehmood (Founder) and Zara Saleem (CEO) lead a full-service digital agency for software, websites, mobile apps, design, games, AI, and digital operations.";

export const metadata: Metadata = createMetadata({
  title: "About Us | Founder Fahad Mehmood & CEO Zara Saleem | Draxvane Technologies",
  description: aboutDescription,
  path: "/about",
  ogTitle: "Meet the team",
  ogSubtitle: "Built around what businesses need",
  ogKicker: "ABOUT DRAXVANE",
});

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

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={pageSchema({
          path: "/about",
          name: "About Us",
          description: aboutDescription,
          type: "AboutPage",
        })}
      />
      <main className="about-page">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Draxvane Technologies home">
          <span className="brand-mark">
            <Image
              src="/images/draxvane-logo-header.webp"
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

      <section className="about-hero">
        <div className="about-hero-bg" aria-hidden="true">
          <Image
            src="/images/workspace.webp"
            alt=""
            fill
            sizes="100vw"
            preload
            decoding="sync"
          />
        </div>
        <div className="about-hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> Draxvane Technologies &middot; Full-service digital agency
          </div>
          <h1>
            Digital work,
            <br />
            <span>all under one roof.</span>
          </h1>
          <p>
            Draxvane Technologies is a full-service digital agency. We design,
            build, and support websites, apps, custom software, games, brands,
            AI workflows, and digital operations&mdash;with one connected team for
            the work your business needs online.
          </p>
        </div>
      </section>

      <section className="about-founder-section section-shell">
        <div className="section-heading about-leadership-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> Leadership
            </div>
            <h2>The people <span>behind Draxvane.</span></h2>
          </div>
          <p>
            A focused team leading the work with clarity, care, and a shared
            commitment to building things that matter.
          </p>
        </div>
        <div className="about-person-card about-founder-card about-founder-feature-card">
          <div className="about-founder-photo">
            <Image
              src="/images/about/founder.webp"
              alt="Fahad Mehmood, Founder of Draxvane Technologies"
              fill
              sizes="(max-width: 700px) 260px, 320px"
              preload
              decoding="sync"
            />
          </div>
          <div className="about-person-copy">
            <span className="about-person-role">Founder</span>
            <h2>
              <span>Fahad</span>
              <span>Mehmood</span>
            </h2>
            <p>
              Fahad founded Draxvane Technologies to bring creative,
              technical, and operational skills under one roof. He sets the
              vision, shapes the right team for each project, and keeps the
              work grounded in real business needs.
            </p>
          </div>
        </div>
        <div className="about-leadership-grid">
          <div className="about-person-card about-founder-card about-ceo-card">
            <div className="about-ceo-mark" aria-hidden="true">
              <span className="about-ceo-initials">ZS</span>
              <span className="about-ceo-mark-line" />
              <span className="about-ceo-mark-label">Chief Executive Officer</span>
            </div>
            <div className="about-person-copy about-ceo-copy">
              <span className="about-person-role">CEO</span>
              <h2>
                <span>Zara</span>
                <span>Saleem</span>
              </h2>
              <p>
                Zara leads Draxvane Technologies with clear direction and
                dependable delivery. She turns client goals into practical
                plans, keeps every team aligned, and makes sure each release is
                useful, polished, and built to last.
              </p>
              <div className="about-ceo-focus" aria-label="Focus areas">
                <span>Strategy</span>
                <span>Delivery</span>
                <span>Client partnerships</span>
              </div>
            </div>
          </div>
          <div className="about-cofounders-grid">
            {cofounders.map((cofounder) => (
              <article
                className="about-person-card about-founder-card about-cofounder-card"
                key={cofounder.name}
              >
                <div className="about-founder-photo">
                  <Image
                    src={cofounder.image}
                    alt={`${cofounder.name}, Co-founder of Draxvane Technologies`}
                    fill
                    sizes="(max-width: 700px) 130px, 160px"
                  />
                </div>
                <div className="about-person-copy">
                  <span className="about-person-role">Co-founder</span>
                  <h2>{cofounder.name}</h2>
                  <p>{cofounder.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-values-section section-shell">
        <div className="section-heading about-values-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> What we stand for
            </div>
            <h2>Thoughtful work, <span>built with care.</span></h2>
          </div>
          <p>
            The way we work matters as much as what we deliver. These are the
            principles that guide every project we take on.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => (
            <article className="about-value-card" key={value.title}>
              <span className="about-value-index">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta-section section-shell">
        <div className="contact-card">
          <div className="contact-glow" />
          <div className="eyebrow">
            <span className="eyebrow-line" /> Let&apos;s work together
          </div>
          <h2>Have something<br />in mind?</h2>
          <div className="contact-bottom">
            <p>
              Tell us what you&apos;re working on and we&apos;ll help you find a
              clear next step.
            </p>
            <Link className="button button-primary" href="/contact">
              Start a conversation <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      </main>
    </>
  );
}
