import { createFileRoute } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/site/service-detail";
import { services, pageMeta } from "@/lib/site-content";

export const Route = createFileRoute("/services/ai-development")({
  head: () => ({ meta: pageMeta("AI Development | STRIVORA DIGITAL", "Practical AI-powered solutions, intelligent applications, integrations and useful digital tools from STRIVORA DIGITAL.") }),
  component: AiDevelopmentPage,
});

function AiDevelopmentPage() {
  const service = services.find((item) => item.href === "/services/ai-development");
  return service ? <ServiceDetailPage service={service} /> : null;
}