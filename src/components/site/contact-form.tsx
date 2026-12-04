import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSubmissionSchema } from "@/lib/contact-validation";
import { services } from "@/lib/site-content";

type FormStatus = {
  kind: "idle" | "sending" | "success" | "error";
  message: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = contactSubmissionSchema.safeParse(
      Object.fromEntries(new FormData(form).entries()),
    );

    if (!parsed.success) {
      setStatus({ kind: "error", message: "Please check each field and try again." });
      return;
    }

    setStatus({ kind: "sending", message: "Sending your enquiry…" });

    try {
      const response = await fetch("/api/public/contact-submission", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result: { success?: boolean; error?: string } = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.error || "We couldn’t send your enquiry. Please try again.");
      }

      setStatus({ kind: "success", message: "Your enquiry was received. Thank you." });
      form.reset();
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn’t send your enquiry. Please try again.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-busy={status.kind === "sending"}>
      <div className="form-two-column">
        <label className="form-field">
          <span>Full name</span>
          <Input
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label className="form-field">
        <span>Service of interest</span>
        <select className="form-select" name="service" defaultValue="" required>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service.href} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>
      <label className="form-field">
        <span>Subject</span>
        <Input name="subject" placeholder="What would you like to discuss?" required minLength={2} maxLength={120} />
      </label>
      <label className="form-field">
        <span>Message</span>
        <Textarea
          name="message"
          placeholder="Tell us a little about what you need."
          required
          minLength={10}
          maxLength={4000}
          rows={5}
        />
      </label>
      <div className="contact-honeypot" aria-hidden="true">
        <label>
          <span>Leave this field empty</span>
          <Input name="website" tabIndex={-1} autoComplete="off" maxLength={300} />
        </label>
      </div>
      <div className="form-submit-row">
        <Button type="submit" size="lg" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
          {status.kind !== "sending" ? <ArrowUpRight aria-hidden="true" /> : null}
        </Button>
        <p
          className={`form-note${status.kind === "error" ? " form-note-error" : ""}${status.kind === "success" ? " form-note-success" : ""}`}
          aria-live={status.kind === "error" ? "assertive" : "polite"}
          aria-atomic="true"
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}