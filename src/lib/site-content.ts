import type { LucideIcon } from "lucide-react";
import {
  Aperture,
  Bot,
  Braces,
  Clapperboard,
  MonitorPlay,
  Workflow,
} from "lucide-react";

import founderImage from "@/assets/founder.png.asset.json";
import logoImage from "@/assets/strivora-logo.png.asset.json";
import aiAgentImage from "@/assets/ai-agent-workflow.jpeg.asset.json";
import youtubeWorkflowImage from "@/assets/youtube-automation-workflow.jpeg.asset.json";
import socialWorkflowImage from "@/assets/social-posting-workflow.jpeg.asset.json";
import videoEditingImage from "@/assets/video-editing-desktop.jpeg.asset.json";
import mobileEditingImage from "@/assets/video-editing-mobile.png.asset.json";
import youtubeAnalyticsImage from "@/assets/youtube-analytics.jpeg.asset.json";
import productAdImage from "@/assets/product-ad-sample.jpeg.asset.json";
import shortFormVideo from "@/assets/short-form-edit-demo.mp4.asset.json";

export const brand = {
  name: "STRIVORA DIGITAL",
  shortName: "STRIVORA",
  tagline: "Building Smarter Digital Experiences.",
  category: "AI & Digital Solutions",
  description:
    "We combine artificial intelligence, automation and digital creativity to help individuals and businesses build smarter, more effective digital experiences.",
  founder: "Mujahid Abdullah",
  role: "Founder & CEO",
  email: "mujahidabdullah594@gmail.com",
  whatsapp: "07073125482",
  whatsappUrl: "https://wa.me/2347073125482",
  linkedIn: "https://www.linkedin.com/in/abdullah-mujahid-124022416",
  x: "https://x.com/ceoalade594?s=11",
};

export const images = {
  founder: founderImage.url,
  logo: logoImage.url,
};

export const navigation = [
  { label: "Home", href: "/" as const },
  { label: "About", href: "/about" as const },
  { label: "Services", href: "/services" as const },
  { label: "Portfolio", href: "/portfolio" as const },
  { label: "Contact", href: "/contact" as const },
];

export type ServiceHref =
  | "/services/ai-development"
  | "/services/ai-youtube-automation"
  | "/services/ai-website-development"
  | "/services/video-editing"
  | "/services/product-ads";

export type Service = {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  href: ServiceHref;
  icon: LucideIcon;
  intro: string;
  details: string;
  benefits: string[];
  applications: string[];
  relatedSamples: string[];
};

export const services: Service[] = [
  {
    number: "01",
    title: "AI Development",
    shortTitle: "AI development",
    description:
      "Practical AI-powered solutions, intelligent applications, useful digital tools and integrations built around real needs.",
    href: "/services/ai-development",
    icon: Bot,
    intro: "Put useful artificial intelligence to work.",
    details:
      "Explore custom AI tools and integrations that can help people work with information, support everyday tasks and connect digital services. Each project starts with the problem to solve and the people who will use the solution.",
    benefits: [
      "Bring useful AI capabilities into an existing digital experience.",
      "Shape a tool around a specific workflow or user need.",
      "Connect AI features with the services and information a project already uses.",
    ],
    applications: [
      "AI assistants and conversational experiences",
      "AI integrations for websites and digital products",
      "Purpose-built tools for information-heavy tasks",
    ],
    relatedSamples: ["ai-agent-flow"],
  },
  {
    number: "02",
    title: "AI & YouTube Automation",
    shortTitle: "AI & YouTube automation",
    description:
      "AI-powered content creation and streamlined YouTube workflows for people building a consistent publishing process.",
    href: "/services/ai-youtube-automation",
    icon: Workflow,
    intro: "Make content workflows more connected.",
    details:
      "Plan and explore workflows that bring content steps together—from shaping an idea through production and publishing. Automation supports a process; creative direction, review and platform decisions remain with the people behind the channel.",
    benefits: [
      "See content steps as a clearer, connected workflow.",
      "Reduce repetitive handoffs between content tasks.",
      "Keep human review part of a responsible publishing process.",
    ],
    applications: [
      "AI-assisted video content workflows",
      "Content planning and publishing processes",
      "Connected steps for channel operations",
    ],
    relatedSamples: ["youtube-workflow", "youtube-analytics"],
  },
  {
    number: "03",
    title: "AI Website Development",
    shortTitle: "AI website development",
    description:
      "Modern, responsive websites that give individuals, businesses, startups and brands a thoughtful digital home.",
    href: "/services/ai-website-development",
    icon: Braces,
    intro: "A digital home made for your next step.",
    details:
      "Bring your offer and ideas into a clear, easy-to-use website. From structure and visual design through responsive implementation, the focus stays on a coherent brand experience that works across screens.",
    benefits: [
      "Present your services and story with clarity.",
      "Give visitors a consistent experience across phone and desktop.",
      "Create room to grow as your business and content evolve.",
    ],
    applications: [
      "Business and personal websites",
      "Startup and product websites",
      "Service pages and online portfolios",
    ],
    relatedSamples: [],
  },
  {
    number: "04",
    title: "Video Editing",
    shortTitle: "video editing",
    description:
      "Raw footage and creative ideas shaped into engaging video for social media, promotions and digital platforms.",
    href: "/services/video-editing",
    icon: Clapperboard,
    intro: "Turn footage into a considered final cut.",
    details:
      "Shape footage into a clear visual story with thoughtful pacing and platform-aware framing. The supplied examples show editing timelines and a short-form preview; the final format is planned around the intended channel.",
    benefits: [
      "Give raw footage a more cohesive visual rhythm.",
      "Prepare edits for the platform and format they are meant for.",
      "Bring creative direction and footage together in a polished cut.",
    ],
    applications: [
      "Short-form social video",
      "Promotional and brand videos",
      "Digital content for online channels",
    ],
    relatedSamples: ["video-timeline", "short-form-edit"],
  },
  {
    number: "05",
    title: "Product Ads",
    shortTitle: "product advertisements",
    description:
      "Promotional visuals and content that help brands present products with care and a clear point of view.",
    href: "/services/product-ads",
    icon: Aperture,
    intro: "Give your product a more thoughtful showcase.",
    details:
      "Create product-focused promotional content that brings together composition, messaging and visual direction. Each piece is shaped to the brand, product and placement rather than relying on a one-size-fits-all treatment.",
    benefits: [
      "Present a product in a considered visual context.",
      "Keep creative direction aligned with the brand.",
      "Prepare promotional content for relevant digital channels.",
    ],
    applications: [
      "Product launch and promotional visuals",
      "Social media product content",
      "Digital campaign creative",
    ],
    relatedSamples: ["product-promo"],
  },
];

export type PortfolioCategory =
  | "AI Automation"
  | "Video Editing"
  | "YouTube Automation"
  | "Product Ads";

export type PortfolioItem = {
  id: string;
  number: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  alt: string;
  orientation?: "portrait";
  video?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "ai-agent-flow",
    number: "01",
    title: "Support agent workflow",
    category: "AI Automation",
    description:
      "A message-triggered assistant flow shown with connected chat, AI and search components.",
    image: aiAgentImage.url,
    alt: "Screenshot of a message-triggered AI assistant workflow with connected chat and search nodes.",
  },
  {
    id: "social-publishing-flow",
    number: "02",
    title: "Social publishing workflow",
    category: "AI Automation",
    description:
      "A visual workflow branching into LinkedIn and Facebook publishing paths.",
    image: socialWorkflowImage.url,
    alt: "Screenshot of a social posting automation with branching LinkedIn and Facebook paths.",
  },
  {
    id: "youtube-workflow",
    number: "03",
    title: "AI video content workflow",
    category: "YouTube Automation",
    description:
      "A multi-step automation workspace arranged for a video content process.",
    image: youtubeWorkflowImage.url,
    alt: "Screenshot of a multi-step AI video content automation workflow.",
  },
  {
    id: "youtube-analytics",
    number: "04",
    title: "Channel analytics view",
    category: "YouTube Automation",
    description:
      "A sample channel analytics screen showing content, audience and trend views.",
    image: youtubeAnalyticsImage.url,
    alt: "YouTube channel analytics screen with a views graph and content metrics.",
  },
  {
    id: "video-timeline",
    number: "05",
    title: "Video editing timeline",
    category: "Video Editing",
    description:
      "A desktop editing workspace showing a video sequence arranged on a timeline.",
    image: videoEditingImage.url,
    alt: "Desktop video editor showing preview footage and a multi-track timeline.",
  },
  {
    id: "short-form-edit",
    number: "06",
    title: "Short-form edit preview",
    category: "Video Editing",
    description: "A short screen recording of a vertical edit in a mobile video-editing timeline.",
    image: mobileEditingImage.url,
    alt: "Mobile video editing screen with a vertical presenter preview and editing timeline.",
    orientation: "portrait",
    video: shortFormVideo.url,
  },
  {
    id: "product-promo",
    number: "07",
    title: "Botanical product presentation",
    category: "Product Ads",
    description:
      "A sample skincare product arrangement styled with botanical details and soft light.",
    image: productAdImage.url,
    alt: "Skincare bottles and jars arranged with leaves, flowers and smooth stones.",
  },
];

export const portfolioCategories: Array<"All work" | PortfolioCategory> = [
  "All work",
  "AI Automation",
  "Video Editing",
  "YouTube Automation",
  "Product Ads",
];

export const founderIntroduction =
  "I’m Mujahid Abdullah, Founder and CEO of STRIVORA DIGITAL. I’m passionate about artificial intelligence, technology, automation and digital creativity. I enjoy exploring innovative ways to use technology to solve problems, simplify processes and help individuals and businesses build a stronger digital presence.\n\nThrough STRIVORA DIGITAL, my goal is to turn ideas into practical digital solutions that create value and make a difference.";

export const vision =
  "To become a trusted global digital solutions brand, empowering individuals and businesses through innovative AI technologies, intelligent automation and creative digital experiences.";

export const mission =
  "Our mission is to make technology more useful and accessible by delivering innovative AI solutions, automation systems, modern websites and creative digital services that help people and businesses grow.";

export const values = [
  { title: "Innovation", description: "Stay curious about what technology can make more useful." },
  { title: "Creativity", description: "Bring thoughtful ideas and clear visual direction to every project." },
  { title: "Reliability", description: "Approach each collaboration with care, clarity and follow-through." },
  { title: "Growth", description: "Create space for people and businesses to keep moving forward." },
];

export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}