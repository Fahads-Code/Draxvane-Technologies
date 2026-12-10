import Image from "next/image";
import Link from "next/link";
import AgencyVideo from "../components/AgencyVideo";
import HeaderNavigation from "../components/HeaderNavigation";
import HeroPhrase from "../components/HeroPhrase";
import SectionScroll from "../components/SectionScroll";
import ServicesGrid from "../components/ServicesGrid";
import SelectedWork from "../components/SelectedWork";
import StudioGallery from "../components/StudioGallery";
import SiteFooter from "../components/SiteFooter";

const steps = [
  {
    number: "01",
    image: "/images/approach/listen.webp",
    title: "Tell us what you need",
    description: "We listen, ask the right questions, and agree on what a good result looks like.",
  },
  {
    number: "02",
    image: "/images/approach/plan.webp",
    title: "Shape the right plan",
    description: "We match the scope to the right specialists, priorities, and budget.",
  },
  {
    number: "03",
    image: "/images/approach/build.webp",
    title: "Do the work",
    description: "Our team creates, builds, organizes, and checks every deliverable with care.",
  },
  {
    number: "04",
    image: "/images/approach/support.webp",
    title: "Keep things moving",
    description: "Get clear handover and ongoing support as your needs grow or change.",
  },
];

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

export default function Home({ initialSection }: { initialSection?: string }) {
  return (
    <main>
      <SectionScroll section={initialSection} />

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

      <section className="hero section-shell" id="home">
        <video
          className="hero-bg-video is-active"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-background-poster.webp"
          aria-hidden="true"
        >
          {/* Two smaller encodes replace the 3.6 MB original: phones get the
              540p file (~0.9 MB), desktop the 720p file (~1.6 MB). The original
              stays as a fallback for browsers that skip the media attribute. */}
          <source
            media="(max-width: 700px)"
            src="/videos/hero-background-540p.mp4"
            type="video/mp4"
          />
          <source src="/videos/hero-background-720p.mp4" type="video/mp4" />
          <source src="/Hero_Section_bg_draxvane.mp4" type="video/mp4" />
        </video>
        <div className="hero-bg-overlay" aria-hidden="true" />
        <div className="hero-bg-glow" aria-hidden="true" />
        <div className="hero-copy">
          <div className="hero-kicker"><span />Tell us what you need. Everything you need is right here.</div>
          <h1>
            <span className="hero-line"><span>One Agency.</span></span>
            <span className="hero-line">
              <span>
                <span className="headline-light">Every digital </span>
                <HeroPhrase />
              </span>
            </span>
          </h1>
          <p className="hero-description">
            Custom software, websites, mobile apps, games, design, AI, and accurate data entry, planned, built, and delivered by one dedicated team. No gaps, no delays, no chasing multiple people.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">
              Tell us what you need <ArrowIcon />
            </Link>
            <Link className="text-link" href="/services" scroll={false}>
              Explore our services <ArrowIcon />
            </Link>
          </div>
          <div className="hero-note" role="group" aria-label="Our capabilities">
            <span>Budget</span>
            <i aria-hidden="true" />
            <span>Quality</span>
            <i aria-hidden="true" />
            <span>Performance</span>
          </div>
        </div>
      </section>

      <ServicesGrid />

      <SelectedWork />

      <AgencyVideo />

      <section className="manifesto-section" id="about">
        <div className="manifesto-inner section-shell">
          <div className="manifesto-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A partner for the whole picture</div>
            <p className="manifesto">
              From first idea
              <br />
              <span>to the details that get it done.</span>
            </p>
            <div className="manifesto-bottom">
              <p>
                Software, visual design, games, and digital operations all have a
                place on the same team. Work with one point of contact and a clear
                plan, whatever the task.
              </p>
              <Link className="text-link" href="/approach" scroll={false}>
                How we work <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="manifesto-visual" aria-hidden="true">
            <figure className="manifesto-photo manifesto-photo-primary">
              <Image
                src="/images/home/manifesto-design.webp"
                alt=""
                fill
                sizes="(max-width: 900px) 90vw, 42vw"
                loading="lazy"
              />
              <span>Design</span>
            </figure>
            <figure className="manifesto-photo manifesto-photo-secondary">
              <Image
                src="/images/home/manifesto-code.webp"
                alt=""
                fill
                sizes="(max-width: 900px) 45vw, 20vw"
                loading="lazy"
              />
              <span>Build</span>
            </figure>
          </div>
        </div>
      </section>

      <section className="approach-section section-shell" id="approach">
        <div className="section-heading approach-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> Straightforward from day one</div>
            <h2>Big project or small task. <span>Done with care.</span></h2>
          </div>
          <p>From a new product to a one-off design or data task, you always know what happens next.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-media" aria-hidden="true">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 44vw, (max-width: 1100px) 22vw, 280px"
                  loading="lazy"
                />
              </span>
              <span className="step-number">{step.number}</span>
              <span className="step-line" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <StudioGallery />

      <section className="contact-section section-shell" id="contact">
        <div className="contact-card">
          <div className="contact-glow" />
          <div className="eyebrow"><span className="eyebrow-line" /> Start with what you need</div>
          <h2>Tell us what<br />you&apos;re working on.</h2>
          <div className="contact-bottom">
            <p>Software, design, games, automation or data work—share the task and we&apos;ll help you find the next step.</p>
            <Link className="button button-primary" href="/contact">
              Start a conversation <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
