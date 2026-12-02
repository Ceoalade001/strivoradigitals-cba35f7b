import { createFileRoute } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/site/service-detail";
import { services, pageMeta } from "@/lib/site-content";

export const Route = createFileRoute("/services/product-ads")({
  head: () => ({ meta: pageMeta("Product Ads & Promotional Content | STRIVORA DIGITAL", "Product-focused promotional visuals and advertising content shaped around a brand and its audience.") }),
  component: ProductAdsPage,
});

function ProductAdsPage() {
  const service = services.find((item) => item.href === "/services/product-ads");
  return service ? <ServiceDetailPage service={service} /> : null;
}