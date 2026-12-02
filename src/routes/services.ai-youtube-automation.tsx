import { createFileRoute } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/site/service-detail";
import { services, pageMeta } from "@/lib/site-content";

export const Route = createFileRoute("/services/ai-youtube-automation")({
  head: () => ({ meta: pageMeta("AI & YouTube Automation | STRIVORA DIGITAL", "Explore AI-assisted content creation and streamlined YouTube workflows with STRIVORA DIGITAL.") }),
  component: AiYoutubeAutomationPage,
});

function AiYoutubeAutomationPage() {
  const service = services.find((item) => item.href === "/services/ai-youtube-automation");
  return service ? <ServiceDetailPage service={service} /> : null;
}