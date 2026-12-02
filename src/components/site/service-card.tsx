import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import type { Service } from "@/lib/site-content";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card-topline">
        <span className="service-number">{service.number}</span>
        <Icon className="service-icon" aria-hidden="true" />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Button asChild variant="link" className="service-card-link">
        <Link to={service.href}>
          Learn more <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    </article>
  );
}

export function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <div className="services-grid">
      {services.map((service) => (
        <ServiceCard key={service.href} service={service} />
      ))}
    </div>
  );
}