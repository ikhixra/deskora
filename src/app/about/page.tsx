import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Deskora helps people build productive and beautiful workspaces — through honest setup guides and carefully curated gear.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Real setups, not stock photos",
    body: "Every guide is grounded in how people actually work — students, developers, freelancers, and remote teams.",
  },
  {
    title: "Honest recommendations",
    body: "We only suggest gear we'd put on our own desks. If something isn't worth it, we say so plainly.",
  },
  {
    title: "Function before flex",
    body: "Aesthetic matters, but comfort and focus come first. A beautiful desk you can't work at isn't a win.",
  },
];

export default function AboutPage() {
  return (
    <div className="container py-16 sm:py-24">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Our story</p>
        <h1 className="heading-display mt-3 text-4xl sm:text-5xl">
          Workspaces shape how we work — and how we feel
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Deskora started with a simple frustration: setup advice online was either a
          wall of affiliate links or unattainable influencer photoshoots. We wanted
          something in between — practical, beautiful, and honest. So we built it.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Today, Deskora helps thousands of people build productive and beautiful
          workspaces, one thoughtful upgrade at a time.
        </p>
      </FadeIn>

      <Stagger className="mx-auto mt-16 grid max-w-4xl gap-5 md:grid-cols-3">
        {values.map((v, i) => (
          <StaggerItem key={v.title}>
            <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-soft">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="heading-display mt-3 text-lg">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn className="mx-auto mt-16 flex max-w-2xl flex-col items-center gap-4 text-center">
        <p className="text-muted">Want setup ideas in your inbox?</p>
        <Button asChild variant="accent" size="lg">
          <Link href="/newsletter">Join the newsletter</Link>
        </Button>
      </FadeIn>
    </div>
  );
}
