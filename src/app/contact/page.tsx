import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FadeIn } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Deskora team — collaborations, gear suggestions, or feedback welcome.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container py-16 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn>
          <p className="eyebrow">Say hello</p>
          <h1 className="heading-display mt-3 text-4xl sm:text-5xl">
            Let's talk workspaces
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Have a setup to share, a product worth reviewing, or a collaboration in
            mind? We read every message.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Mail className="size-5" />
              </span>
              <div className="text-sm">
                <p className="font-medium text-ink">Email</p>
                <p className="text-muted">hello@deskora.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <MessageSquare className="size-5" />
              </span>
              <div className="text-sm">
                <p className="font-medium text-ink">Collabs & PR</p>
                <p className="text-muted">partners@deskora.com</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
            <ContactForm />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
