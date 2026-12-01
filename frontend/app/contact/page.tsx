import Image from "next/image";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import HeaderNavigation from "../../components/HeaderNavigation";
import SiteFooter from "../../components/SiteFooter";

export default function ContactPage() {
  return (
    <main className="contact-page">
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

      <section className="contact-page-hero section-shell">
        <div className="contact-hero-bg" aria-hidden="true">
          <Image
            src="/images/contact/studio.webp"
            alt=""
            fill
            sizes="100vw"
            priority
          />
        </div>
        <div className="contact-page-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> Start a conversation
          </div>
          <h1>Let&apos;s make<br /><span>it happen.</span></h1>
          <p>
            Share what you&apos;re planning. We&apos;ll review the details and help
            you find the clearest next step.
          </p>
        </div>

        <aside className="contact-details" aria-label="Contact details">
          <figure className="contact-aside-image">
            <Image
              src="/images/contact/design-review-sm.webp"
              alt="A team reviewing a project together"
              fill
              sizes="260px"
              decoding="sync"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
          <div>
            <span>Email</span>
            <a href="mailto:company@draxvane.com">company@draxvane.com</a>
          </div>
          <div>
            <span>Typical response</span>
            <p>Within 1–2 hours</p>
          </div>
        </aside>
      </section>

      <section className="contact-form-section section-shell">
        <ContactForm />
      </section>

      <SiteFooter />
    </main>
  );
}
