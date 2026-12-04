import { z } from "zod";

import { services } from "@/lib/site-content";

const serviceTitles = new Set(services.map((service) => service.title));

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  service: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .refine((value) => serviceTitles.has(value), "Choose a listed service."),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(300).optional(),
});

export type ContactSubmission = z.output<typeof contactSubmissionSchema>;