import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { brand, images, navigation } from "@/lib/site-content";

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" className={`brand-lockup${footer ? " brand-lockup-footer" : ""}`} aria-label="STRIVORA DIGITAL home">
      <img src={images.logo} alt="STRIVORA DIGITAL logo" className="brand-lockup-image" />
      <span className="brand-lockup-copy">
        <span className="brand-lockup-name">STRIVORA</span>
        <span className="brand-lockup-caption">DIGITAL</span>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      return;
    }

    const revealTargets = document.querySelectorAll<HTMLElement>(
      [
        ".hero-copy > *",
        ".hero-portrait",
        ".page-hero-copy > *",
        ".section-intro",
        ".services-grid > *",
        ".why-grid > *",
        ".portfolio-grid > *",
        ".founder-preview-image",
        ".founder-preview-copy > *",
        ".vision-band-inner > *",
        ".founder-profile-image",
        ".founder-profile-copy > *",
        ".statement-block",
        ".values-grid > *",
        ".approach-item",
        ".service-hero-layout > *",
        ".application-item",
        ".contact-method",
        ".contact-form",
        ".cta-inner > *",
      ].join(","),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );

    revealTargets.forEach((target) => {
      target.classList.add("reveal-on-scroll");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      revealTargets.forEach((target) => target.classList.remove("reveal-on-scroll", "reveal-visible"));
    };
  }, []);

  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="page-wrap site-header-inner">
          <BrandLockup />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="nav-link"
                activeProps={{ className: "nav-link-active" }}
                activeOptions={{ exact: item.href === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-action">
            <Button asChild size="sm">
              <Link to="/contact">
                Let’s talk <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav
          id="mobile-site-navigation"
          className={`mobile-nav${menuOpen ? " mobile-nav-open" : ""}`}
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          <div className="page-wrap mobile-nav-inner">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="mobile-nav-link"
                activeProps={{ className: "mobile-nav-link-active" }}
                activeOptions={{ exact: item.href === "/" }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
            <Button asChild className="mobile-nav-cta">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Let’s work together <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="page-wrap">
          <div className="footer-main">
            <div className="footer-brand-column">
              <BrandLockup footer />
              <p>{brand.description}</p>
            </div>
            <div className="footer-link-column">
              <span className="footer-heading">Explore</span>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/portfolio">Portfolio</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="footer-link-column">
              <span className="footer-heading">Get in touch</span>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <a href={brand.whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={brand.linkedIn} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={brand.x} target="_blank" rel="noreferrer">
                X
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} STRIVORA DIGITAL</span>
            <span>{brand.tagline}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}