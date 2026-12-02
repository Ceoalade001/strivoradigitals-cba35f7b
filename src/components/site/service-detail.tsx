import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/cta-section";
import { PortfolioCard } from "@/components/site/portfolio-card";
import { portfolioItems, services, type Service } from "@/lib/site-content";
import { SiteLayout } from "@/components/site/site-layout";

export function ServiceDetailPage({ service }: { service: Service }) {
  const Icon = service.icon;
  const relatedSamples = portfolioItems.filter((item) => service.relatedSamples.includes(item.id));

  return (
    <SiteLayout>
      <section className="page-hero section-space">
        <div className="page-wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight aria-hidden="true" />
            <Link to="/services">Services</Link>
            <ChevronRight aria-hidden="true" />
            <span>{service.title}</span>
          </nav>
          <div className="service-hero-layout">
            <div>
              <p className="eyebrow">SERVICE {service.number} · STRIVORA DIGITAL</p>
              <h1 className="page-title">{service.intro}</h1>
              <p className="page-lede">{service.description}</p>
              <div className="hero-actions">
                <Button asChild size="lg">
                  <Link to="/contact">
                    Enquire about this service <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="service-symbol" aria-hidden="true">
              <span className="service-symbol-number">{service.number}</span>
              <Icon />
              <span className="service-symbol-caption">Ideas into practical solutions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap service-information-grid">
          <div>
            <p className="eyebrow">The service</p>
            <h2 className="section-title">Designed around useful outcomes.</h2>
          </div>
          <p className="service-long-description">{service.details}</p>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap benefit-grid">
          <div>
            <p className="eyebrow">Why it matters</p>
            <h2 className="section-title">A clearer way forward.</h2>
          </div>
          <ul className="check-list">
            {service.benefits.map((benefit) => (
              <li key={benefit}>
                <Check aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <div className="applications-heading">
            <div>
              <p className="eyebrow">Possible applications</p>
              <h2 className="section-title">Where it can fit.</h2>
            </div>
            <p className="section-description">
              Every project is shaped around its audience, purpose and practical requirements.
            </p>
          </div>
          <div className="application-list">
            {service.applications.map((application, index) => (
              <div className="application-item" key={application}>
                <span>0{index + 1}</span>
                <p>{application}</p>
                <ArrowRight aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedSamples.length > 0 ? (
        <section className="section-space section-divider">
          <div className="page-wrap">
            <div className="applications-heading">
              <div>
                <p className="eyebrow">From the portfolio</p>
                <h2 className="section-title">Related samples.</h2>
              </div>
              <Button asChild variant="ghost">
                <Link to="/portfolio">
                  See all work <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="portfolio-grid portfolio-grid-related">
              {relatedSamples.map((item) => (
                <PortfolioCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaSection title="Let’s discuss your next step." />
      <div className="service-next-links page-wrap" aria-label="Other services">
        {services
          .filter((other) => other.href !== service.href)
          .map((other) => (
            <Link key={other.href} to={other.href}>
              {other.title} <ArrowRight aria-hidden="true" />
            </Link>
          ))}
      </div>
    </SiteLayout>
  );
}