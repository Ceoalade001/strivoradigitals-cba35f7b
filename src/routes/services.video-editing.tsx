import { createFileRoute } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/site/service-detail";
import { services, pageMeta } from "@/lib/site-content";

export const Route = createFileRoute("/services/video-editing")({
  head: () => ({ meta: pageMeta("Video Editing | STRIVORA DIGITAL", "Creative video editing for social media, promotions and digital platforms from STRIVORA DIGITAL.") }),
  component: VideoEditingPage,
});

function VideoEditingPage() {
  const service = services.find((item) => item.href === "/services/video-editing");
  return service ? <ServiceDetailPage service={service} /> : null;
}