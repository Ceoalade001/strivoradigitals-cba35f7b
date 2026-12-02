import { createFileRoute } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/site/service-detail";
import { services, pageMeta } from "@/lib/site-content";

export const Route = createFileRoute("/services/ai-website-development")({
  head: () => ({ meta: pageMeta("AI Website Development | STRIVORA DIGITAL", "Modern, responsive websites for individuals, startups, businesses and brands from STRIVORA DIGITAL.") }),
  component: AiWebsiteDevelopmentPage,
});

function AiWebsiteDevelopmentPage() {
  const service = services.find((item) => item.href === "/services/ai-website-development");
  return service ? <ServiceDetailPage service={service} /> : null;
}