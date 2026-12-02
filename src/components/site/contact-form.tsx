import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { brand, services } from "@/lib/site-content";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService of interest: ${service}\n\n${message}`,
    );

    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your enquiry ready. Press Send there to complete it.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-two-column">
        <label className="form-field">
          <span>Full name</span>
          <Input name="name" autoComplete="name" placeholder="Your name" required minLength={2} />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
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
        <span>Message</span>
        <Textarea
          name="message"
          placeholder="Tell us a little about what you need."
          required
          minLength={10}
          rows={5}
        />
      </label>
      <div className="form-submit-row">
        <Button type="submit" size="lg">
          Prepare enquiry <ArrowUpRight aria-hidden="true" />
        </Button>
        <p className="form-note" aria-live="polite">
          {status || "Your message will be sent from your email app."}
        </p>
      </div>
    </form>
  );
}