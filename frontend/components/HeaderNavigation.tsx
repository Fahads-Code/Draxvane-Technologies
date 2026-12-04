"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "../lib/services";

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

function ChevronIcon() {
  return (
    <svg aria-hidden="true" className="nav-dropdown-chevron" viewBox="0 0 20 20" fill="none">
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  );
}

export default function HeaderNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openServices = () => {
    if (window.innerWidth <= 700) return;
    cancelClose();
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    if (window.innerWidth <= 700) return;
    cancelClose();
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };

  const closeServices = () => {
    cancelClose();
    setServicesOpen(false);
  };

  const scrollToSection = (id: string) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setServicesOpen(false);
        if (closeTimer.current) clearTimeout(closeTimer.current);
      }
    };

    const closeOnDesktop = () => {
      if (window.innerWidth > 700 && isMenuOpen) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [isMenuOpen]);

  const closeAll = () => {
    closeServices();
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`main-nav${isMenuOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
        id="main-navigation"
      >
        <Link
          className={isActive("/work") ? "is-active" : undefined}
          aria-current={isActive("/work") ? "page" : undefined}
          href="/work"
          onClick={() => setIsMenuOpen(false)}
        >
          Our work
        </Link>
        <div
          className={`nav-dropdown${servicesOpen ? " is-open" : ""}`}
          onMouseEnter={openServices}
          onMouseLeave={scheduleClose}
          onFocusCapture={openServices}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              closeServices();
            }
          }}
        >
          <Link
            className={`nav-dropdown-trigger${isActive("/services") ? " is-active" : ""}`}
            aria-current={isActive("/services") ? "page" : undefined}
            aria-haspopup="true"
            aria-expanded={servicesOpen}
            aria-controls="services-dropdown"
            href="/services"
            scroll={false}
            onClick={(event) => {
              if (window.innerWidth <= 700) {
                event.preventDefault();
                setServicesOpen((open) => !open);
                return;
              }
              if (pathname === "/services") {
                event.preventDefault();
                scrollToSection("services");
              }
              closeAll();
            }}
          >
            What we do <ChevronIcon />
          </Link>
          <div className="services-dropdown" id="services-dropdown">
            <div className="services-dropdown-head">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> Services</div>
                <p>Everything you need, in one place.</p>
              </div>
              <Link
                className="services-dropdown-all"
                href="/services"
                scroll={false}
                onClick={(event) => {
                  if (pathname === "/services") {
                    event.preventDefault();
                    scrollToSection("services");
                  }
                  closeAll();
                }}
              >
                View all <ArrowIcon />
              </Link>
            </div>
            <div className="services-dropdown-grid">
              {services.map((service) => (
                <Link
                  className="services-dropdown-item"
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={closeAll}
                >
                  <span className="services-dropdown-number">{service.number}</span>
                  <span>
                    <strong>{service.title}</strong>
                    <small>{service.summary}</small>
                  </span>
                </Link>
              ))}
            </div>
            <div className="services-dropdown-foot">
              <span>Not sure where to start?</span>
              <Link href="/contact" onClick={closeAll}>
                Talk to us <ArrowIcon diagonal />
              </Link>
            </div>
          </div>
        </div>
        <Link
          className={isActive("/approach") ? "is-active" : undefined}
          aria-current={isActive("/approach") ? "page" : undefined}
          href="/approach"
          scroll={false}
          onClick={(event) => {
            if (pathname === "/approach") {
              event.preventDefault();
              scrollToSection("approach");
            }
            setIsMenuOpen(false);
          }}
        >
          Our approach
        </Link>
        <Link
          className={isActive("/about") ? "is-active" : undefined}
          aria-current={isActive("/about") ? "page" : undefined}
          href="/about"
          onClick={() => setIsMenuOpen(false)}
        >
          About us
        </Link>
        <button
          type="button"
          className="header-cta mobile-menu-cta header-chat-trigger"
          data-chat-trigger="header-mobile"
          onClick={() => {
            setIsMenuOpen(false);
            window.dispatchEvent(new Event("draxvane:chat:open"));
          }}
        >
          Ask AI
        </button>
        <Link
          className="header-cta mobile-menu-cta"
          href="/contact"
          onClick={() => setIsMenuOpen(false)}
        >
          Let&apos;s talk <ArrowIcon diagonal />
        </Link>
      </nav>
      <div className="header-actions">
        <button
          type="button"
          className="header-chat-trigger"
          data-chat-trigger="header"
          aria-label="Ask AI"
          aria-haspopup="dialog"
          aria-controls="draxvane-assistant"
          onClick={() => window.dispatchEvent(new Event("draxvane:chat:open"))}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 18.5 4.5 20l.7-3A8 8 0 1 1 7 18.5Z" />
            <path d="M8.5 10h7M8.5 13h4.5" />
          </svg>
          <span>Ask AI</span>
        </button>
        <Link className="header-cta desktop-menu-cta" href="/contact">
          Let&apos;s talk <ArrowIcon diagonal />
        </Link>
      </div>
      <button
        className={`menu-toggle${isMenuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </>
  );
}
