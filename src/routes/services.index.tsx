import { createFileRoute } from "@tanstack/react-router";

import { CtaSection } from "@/components/site/cta-section";
import { SectionIntro } from "@/components/site/section-intro";
import { ServicesGrid } from "@/components/site/service-card";
import { SiteLayout } from "@/components/site/site-layout";
import { brand, pageMeta, services } from "@/lib/site-content";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: pageMeta(
      "Services | AI, Automation, Websites & Creative Work | STRIVORA DIGITAL",
      "Explore five services from STRIVORA DIGITAL: AI development, YouTube automation, website development, video editing and product ads.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="page-hero section-space">
        <div className="page-wrap page-hero-copy">
          <p className="eyebrow">Services · {brand.category}</p>
          <h1 className="page-title">Digital services for ideas with somewhere to go.</h1>
          <p className="page-lede">
            Practical AI, automation and creative services for individuals, entrepreneurs, startups and businesses.
          </p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-wrap">
          <SectionIntro
            eyebrow="Explore the services"
            title="Find the right place to begin."
            description="Each service has its own focus and a dedicated page with more detail."
          />
          <ServicesGrid services={services} />
        </div>
      </section>
      <CtaSection title="Not sure which service fits?" description="Share what you’re trying to accomplish and start with a conversation." />
    </SiteLayout>
  );
}