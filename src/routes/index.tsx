import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/cta-section";
import { PortfolioCard } from "@/components/site/portfolio-card";
import { SectionIntro } from "@/components/site/section-intro";
import { ServicesGrid } from "@/components/site/service-card";
import { SiteLayout } from "@/components/site/site-layout";
import { brand, founderIntroduction, images, mission, pageMeta, portfolioItems, services, vision } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "STRIVORA DIGITAL | Building Smarter Digital Experiences",
      "Explore practical AI, automation, website development and creative digital services from STRIVORA DIGITAL.",
    ),
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <section className="hero-band">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="page-wrap hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">AI & digital solutions</p>
            <h1 className="hero-title">
              <span>STRIVORA</span>
              <em>DIGITAL</em>
            </h1>
            <p className="hero-tagline">{brand.tagline}</p>
            <p className="hero-description">{brand.description}</p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <Link to="/services">
                  Explore our services <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Let’s work together</Link>
              </Button>
            </div>
            <p className="hero-note">AI · AUTOMATION · DIGITAL CREATIVITY</p>
          </div>
          <figure className="hero-portrait">
            <div className="hero-portrait-frame">
              <img src={images.founder} alt="Mujahid Abdullah, Founder and CEO of STRIVORA DIGITAL" />
            </div>
            <figcaption>
              <span>{brand.founder}</span>
              <span>{brand.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-space">
        <div className="page-wrap intro-split">
          <SectionIntro eyebrow="Built for what’s next" title="Technology with a practical purpose." />
          <div className="intro-copy">
            <p>{brand.description}</p>
            <Link to="/about" className="text-link">
              Get to know STRIVORA <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <SectionIntro
            eyebrow="What we do"
            title="Five ways to move an idea forward."
            description="Practical services across artificial intelligence, automation, websites and digital creativity."
          />
          <ServicesGrid services={services} />
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <SectionIntro
            eyebrow="The STRIVORA approach"
            title="Thoughtful work. Useful technology."
            description="A considered approach to building digital experiences that are clear, purposeful and ready to grow."
          />
          <div className="why-grid">
            <article className="why-item">
              <span>01</span>
              <h3>Start with the need</h3>
              <p>Understand the people, purpose and problem before choosing the tools.</p>
            </article>
            <article className="why-item">
              <span>02</span>
              <h3>Make complexity useful</h3>
              <p>Bring technology and creative thinking together in a way that feels clear.</p>
            </article>
            <article className="why-item">
              <span>03</span>
              <h3>Build with room to grow</h3>
              <p>Create digital experiences that can evolve alongside the people using them.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <div className="portfolio-heading-row">
            <SectionIntro eyebrow="Selected samples" title="Work in progress, made visible." />
            <p className="portfolio-disclaimer">
              A look at workflow, video and promotional samples created by STRIVORA DIGITAL.
            </p>
          </div>
          <div className="portfolio-grid">
            {portfolioItems.slice(0, 3).map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
          <div className="section-end-link">
            <Button asChild variant="outline">
              <Link to="/portfolio">
                Explore the portfolio <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap founder-preview">
          <div className="founder-preview-image">
            <img src={images.founder} alt="Mujahid Abdullah, Founder and CEO" loading="lazy" />
          </div>
          <div className="founder-preview-copy">
            <p className="eyebrow">Meet the founder</p>
            <h2>{brand.founder}</h2>
            <p className="founder-role">{brand.role}, STRIVORA DIGITAL</p>
            <p>{founderIntroduction.split("\n\n")[0]}</p>
            <Link to="/about" className="text-link">
              Read our story <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="vision-band">
        <div className="page-wrap vision-band-inner">
          <p className="eyebrow">Our vision</p>
          <blockquote>“{vision}”</blockquote>
        </div>
      </section>

      <CtaSection
        eyebrow="Let’s make it useful"
        title="A good idea deserves a thoughtful next step."
        description={mission}
      />
    </SiteLayout>
  );
}