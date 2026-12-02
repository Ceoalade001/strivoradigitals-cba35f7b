import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/cta-section";
import { PortfolioCard } from "@/components/site/portfolio-card";
import { SiteLayout } from "@/components/site/site-layout";
import { pageMeta, portfolioCategories, portfolioItems, type PortfolioCategory } from "@/lib/site-content";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: pageMeta(
      "Portfolio Samples | STRIVORA DIGITAL",
      "Browse AI automation, video editing, YouTube automation and product advertising samples from STRIVORA DIGITAL.",
    ),
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<"All work" | PortfolioCategory>("All work");
  const filteredItems =
    activeFilter === "All work"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <SiteLayout>
      <section className="page-hero section-space">
        <div className="page-wrap page-hero-copy">
          <p className="eyebrow">Selected work</p>
          <h1 className="page-title">Ideas, workflows and creative samples.</h1>
          <p className="page-lede">
            Explore real demonstrations across AI automation, video editing, YouTube automation and product ads.
          </p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-wrap">
          <div className="portfolio-heading-row">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 className="section-title">A closer look at the work.</h2>
            </div>
            <p className="portfolio-disclaimer">
              These are sample demonstrations from STRIVORA DIGITAL, not client case studies.
            </p>
          </div>
          <div className="portfolio-filters" role="group" aria-label="Filter portfolio samples">
            {portfolioCategories.map((category) => (
              <Button
                key={category}
                type="button"
                size="sm"
                variant={activeFilter === category ? "default" : "outline"}
                aria-pressed={activeFilter === category}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          {filteredItems.length > 0 ? (
            <div className="portfolio-grid">
              {filteredItems.map((item) => (
                <PortfolioCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <p className="portfolio-empty">More samples are on the way.</p>
          )}
        </div>
      </section>
      <CtaSection title="Have a project in mind?" />
    </SiteLayout>
  );
}