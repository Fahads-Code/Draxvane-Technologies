import Image from "next/image";
import Link from "next/link";
import { services, whatsappUrl } from "../lib/services";
import { socialProfiles } from "../lib/social";

const socialIcons = {
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
};

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.6h2.6l.4-3H13.5V8.4c0-.87.24-1.46 1.5-1.46h1.6V4.2c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.91 1.42-3.91 4.03v2.29H7.8v3h2.55V21h3.15Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.1 8.6H3.2V21h2.9V8.6ZM4.65 3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM21 14.1c0-3.2-1.7-4.7-4-4.7a3.5 3.5 0 0 0-3.1 1.7V8.6H11V21h2.9v-6.5c0-1.7.9-2.7 2.3-2.7 1.3 0 1.9.9 1.9 2.7V21H21v-6.9Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function SiteFooter() {
  const whatsappLink = whatsappUrl();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <Link className="brand footer-brand" href="/" aria-label="Draxvane Technologies home">
            <span className="brand-mark">
              <Image
                src="/images/draxvane-logo-header.webp"
                alt="Draxvane Technologies"
                width={2090}
                height={375}
                sizes="200px"
                decoding="async"
              />
            </span>
          </Link>
          <p>
            One connected team for software, design, games, AI, and digital
            operations.
          </p>
          <p className="footer-leadership">
            Founder <strong>Fahad Mehmood</strong> · CEO <strong>Zara Saleem</strong>
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <div className="footer-col">
            <span className="footer-col-title">Explore</span>
            <Link href="/work">Our work</Link>
            <Link href="/services">Services</Link>
            <Link href="/approach">Our approach</Link>
            <Link href="/about">About us</Link>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Services</span>
            {services.slice(0, 5).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {service.title}
              </Link>
            ))}
            <Link href="/services">All services</Link>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Start a project</span>
            <Link href="/contact">Contact us</Link>
            <Link href="/book">Book a consultation</Link>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href="mailto:hello@draxvane.com">hello@draxvane.com</a>
          </div>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <span className="copyright">© 2026 Draxvane Technologies</span>
          <a href="mailto:hello@draxvane.com">hello@draxvane.com</a>
        </div>

        <div className="footer-social" aria-label="Social media links">
          {socialProfiles.map(({ name, url }) => {
            const Icon = socialIcons[name];
            return (
              <a
                className="footer-social-link"
                data-network={name.toLowerCase()}
                href={url}
                key={name}
                aria-label={name}
                title={name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
