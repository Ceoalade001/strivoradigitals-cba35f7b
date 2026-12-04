import { createFileRoute } from "@tanstack/react-router";

import { contactSubmissionSchema } from "@/lib/contact-validation";

const jsonResponse = (body: { success: boolean; error?: string }, status: number) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

export const Route = createFileRoute("/api/public/contact-submission")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");

        if (!origin) {
          return jsonResponse({ success: false, error: "Please submit the form from this website." }, 403);
        }

        try {
          if (new URL(origin).origin !== new URL(request.url).origin) {
            return jsonResponse({ success: false, error: "Please submit the form from this website." }, 403);
          }
        } catch {
          return jsonResponse({ success: false, error: "Please submit the form from this website." }, 403);
        }

        const contentLength = Number(request.headers.get("content-length") ?? 0);
        if (contentLength > 12_000) {
          return jsonResponse({ success: false, error: "Your enquiry is too long. Please shorten it and try again." }, 413);
        }

        const rawBody = await request.text();
        if (new TextEncoder().encode(rawBody).byteLength > 12_000) {
          return jsonResponse({ success: false, error: "Your enquiry is too long. Please shorten it and try again." }, 413);
        }

        let body: unknown;
        try {
          body = JSON.parse(rawBody);
        } catch {
          return jsonResponse({ success: false, error: "Please check each field and try again." }, 400);
        }

        const parsed = contactSubmissionSchema.safeParse(body);
        if (!parsed.success) {
          return jsonResponse({ success: false, error: "Please check each field and try again." }, 400);
        }

        if (parsed.data.website?.trim()) {
          return jsonResponse({ success: false, error: "Please check each field and try again." }, 400);
        }

        const sourceAddress = request.headers.get("cf-connecting-ip")?.trim() || "unavailable";
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(sourceAddress));
        const ipHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin.rpc("submit_contact_request", {
            p_ip_hash: ipHash,
            p_name: parsed.data.name,
            p_email: parsed.data.email,
            p_service: parsed.data.service,
            p_subject: parsed.data.subject,
            p_message: parsed.data.message,
          });

          if (error) {
            console.error("Contact submission failed", error.code);
            return jsonResponse({ success: false, error: "We couldn’t save your enquiry. Please try again." }, 500);
          }

          if (data == null) {
            return jsonResponse({ success: false, error: "Too many enquiries. Please wait a few minutes before trying again." }, 429);
          }

          return jsonResponse({ success: true }, 201);
        } catch {
          return jsonResponse({ success: false, error: "We couldn’t save your enquiry. Please try again." }, 500);
        }
      },
    },
  },
});