import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function CtaSection({
  eyebrow = "Start a conversation",
  title = "Have an idea in mind?",
  description = "Tell us what you’re working toward. We’ll explore a practical next step together.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="cta-section">
      <div className="page-wrap cta-inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="cta-description">{description}</p>
        </div>
        <Button asChild size="lg" variant="secondary">
          <Link to="/contact">
            Contact STRIVORA <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}