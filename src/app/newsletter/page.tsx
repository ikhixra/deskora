import type { Metadata } from "next";
import { Check } from "lucide-react";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { FadeIn } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Free Workspace Setup Guide",
  description:
    "Download the free Deskora Workspace Setup Guide — ergonomics, lighting, gear, and layout, in one practical PDF.",
  alternates: { canonical: "/newsletter" },
};

const perks = [
  "A room-by-room setup checklist",
  "Our tested gear picks at every budget",
  "Lighting and ergonomics cheat sheet",
  "Weekly setup ideas, no spam",
];

export default function NewsletterPage() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />
      <div className="container relative py-20 sm:py-28">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Free download</p>
          <h1 className="heading-display mt-3 text-4xl leading-tight sm:text-5xl">
            The Workspace Setup Guide
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Everything we've learned about building a desk that's comfortable, focused,
            and genuinely nice to sit at — distilled into one free guide.
          </p>

          <ul className="mx-auto mt-8 grid max-w-md gap-3 text-left">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-slate">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check className="size-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex justify-center">
            <NewsletterForm cta="Send me the guide" />
          </div>
          <p className="mt-4 text-xs text-muted">
            Join thousands of remote workers, students, and creators.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
