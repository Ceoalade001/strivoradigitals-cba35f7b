import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/cta-section";
import { SectionIntro } from "@/components/site/section-intro";
import { SiteLayout } from "@/components/site/site-layout";
import { brand, founderIntroduction, images, mission, pageMeta, values, vision } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About STRIVORA DIGITAL | People, Purpose & Technology",
      "Meet founder Mujahid Abdullah and learn about the vision, mission and values behind STRIVORA DIGITAL.",
    ),
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="page-hero section-space">
        <div className="page-wrap page-hero-copy">
          <p className="eyebrow">About STRIVORA DIGITAL</p>
          <h1 className="page-title">Ideas made useful. Technology made human.</h1>
          <p className="page-lede">
            {brand.name} brings AI, automation and digital creativity together to help people and businesses build with purpose.
          </p>
          <p className="page-hero-meta">Founded by {brand.founder}</p>
        </div>
      </section>

      <section className="section-space">
        <div className="page-wrap about-story-grid">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">A digital solutions brand with curiosity at its core.</h2>
          </div>
          <div className="about-story-copy">
            <p>{brand.description}</p>
            <p>
              STRIVORA DIGITAL is focused on making technology more useful and accessible—from practical AI and connected workflows to modern websites and creative digital content.
            </p>
            <Button asChild variant="link" className="px-0">
              <Link to="/services">
                Explore our services <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap founder-profile">
          <div className="founder-profile-image">
            <img src={images.founder} alt="Portrait of Mujahid Abdullah" loading="lazy" />
          </div>
          <div className="founder-profile-copy">
            <p className="eyebrow">Founder & CEO</p>
            <h2>{brand.founder}</h2>
            <p className="founder-role">{brand.role}, {brand.name}</p>
            {founderIntroduction.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <SectionIntro eyebrow="What guides us" title="A clear direction for the work ahead." />
          <div className="mission-vision-grid">
            <article className="statement-block">
              <p className="eyebrow">Our vision</p>
              <h2>Empower through possibility.</h2>
              <p>{vision}</p>
            </article>
            <article className="statement-block">
              <p className="eyebrow">Our mission</p>
              <h2>Make technology more useful.</h2>
              <p>{mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <SectionIntro
            eyebrow="Core values"
            title="The principles behind every project."
            description="A thoughtful digital experience depends as much on how it is made as what it does."
          />
          <div className="values-grid">
            {values.map((value, index) => (
              <article className="value-item" key={value.title}>
                <span className="eyebrow">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space section-divider">
        <div className="page-wrap">
          <SectionIntro
            eyebrow="Our approach"
            title="Understand first. Build with intention."
            description="Every engagement begins with a conversation about the need, the audience and the outcome that matters."
          />
          <div className="approach-list">
            {[
              ["01", "Listen", "Get clear on the context, people and priorities."],
              ["02", "Explore", "Consider the right blend of technology and creative thinking."],
              ["03", "Shape", "Turn a promising idea into a practical plan."],
              ["04", "Create", "Deliver a focused digital experience with room to evolve."],
            ].map(([number, title, description]) => (
              <article className="approach-item" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Let’s explore what’s possible." />
    </SiteLayout>
  );
}