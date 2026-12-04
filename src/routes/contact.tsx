import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/contact-form";
import { SiteLayout } from "@/components/site/site-layout";
import { brand, pageMeta } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact STRIVORA DIGITAL | Start a Conversation",
      "Contact STRIVORA DIGITAL by WhatsApp, email, LinkedIn or X, or prepare a project enquiry.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "unavailable">("idle");

  async function copyBusinessEmail() {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopyState("copied");
    } catch {
      setCopyState("unavailable");
    }
  }

  return (
    <SiteLayout>
      <section className="page-hero section-space">
        <div className="page-wrap page-hero-copy">
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">Let’s talk about what you’re building.</h1>
          <p className="page-lede">
            Share a question, a project idea or the challenge you’re working through. We’ll take it from there.
          </p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-wrap contact-layout">
          <div className="contact-information">
            <p className="eyebrow">Reach out directly</p>
            <h2>A good conversation starts here.</h2>
            <p>Choose the contact option that works best for you.</p>
            <div className="contact-methods">
              <a className="contact-method" href={brand.whatsappUrl} target="_blank" rel="noreferrer">
                <span className="contact-method-icon"><MessageCircle aria-hidden="true" /></span>
                <span className="contact-method-copy"><span>WhatsApp</span><span>{brand.whatsapp}</span></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="contact-method" href={`mailto:${brand.email}`}>
                <span className="contact-method-icon"><Mail aria-hidden="true" /></span>
                <span className="contact-method-copy"><span>Email</span><span>{brand.email}</span></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="contact-method" href={brand.whatsappUrl} target="_blank" rel="noreferrer">
                <span className="contact-method-icon"><Phone aria-hidden="true" /></span>
                <span className="contact-method-copy"><span>Call or message</span><span>Open WhatsApp</span></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="contact-copy-email">
              <Button type="button" variant="outline" size="sm" onClick={copyBusinessEmail}>
                {copyState === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copyState === "copied" ? "Email copied" : "Copy email"}
              </Button>
              <span className="contact-copy-status" aria-live="polite" aria-atomic="true">
                {copyState === "unavailable" ? "Copy isn’t available in this browser." : ""}
              </span>
            </div>
            <div className="social-links" aria-label="Social media">
              <a href={brand.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={brand.x} target="_blank" rel="noreferrer">X</a>
            </div>
          </div>
          <div>
            <p className="eyebrow">Project enquiry</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}