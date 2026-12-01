import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingFlow from "../../components/BookingFlow";
import HeaderNavigation from "../../components/HeaderNavigation";
import JsonLd from "../../components/JsonLd";
import SiteFooter from "../../components/SiteFooter";
import { karachiNow } from "../../lib/booking";
import { services } from "../../lib/services";
import { createMetadata } from "../seo";
import { pageSchema } from "../structured-data";
import "./booking.css";

export const metadata: Metadata = createMetadata({
  title: "Book a Free Consultation | Draxvane Technologies",
  description:
    "Choose a date and time for a free 20-minute consultation with Draxvane Technologies and tell us what you would like to build.",
  path: "/book",
  ogTitle: "Book a free consultation",
  ogSubtitle: "Pick a time that works for you",
  ogKicker: "LET'S TALK",
});

type BookPageProps = {
  searchParams: Promise<{ service?: string }>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const { service } = await searchParams;
  const validService = services.some((item) => item.slug === service) ? service : "";

  return (
    <main className="booking-page">
      <JsonLd
        data={pageSchema({
          path: "/book",
          name: "Book a Free Consultation",
          description: "Choose a date and time for a free consultation with Draxvane Technologies.",
        })}
      />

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

      {/* The booking form comes first so it is visible without scrolling. */}
      <div className="section-shell booking-shell">
        <BookingFlow initialService={validService} now={karachiNow()} />
      </div>

      {/* Supporting copy and imagery follow the form and can scroll into view. */}
      <section className="booking-hero section-shell">
        <div className="booking-hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> Let&apos;s talk</div>
          <h1>Pick a time. <span>Let&apos;s talk details.</span></h1>
          <p>
            Choose a slot that suits you, share a few details, and our team will
            confirm your free 20-minute consultation by email.
          </p>
        </div>
        <figure className="booking-hero-image" aria-hidden="true">
          <Image
            src="/images/book/consultation.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 320px"
          />
        </figure>
      </section>

      <SiteFooter />
    </main>
  );
}
