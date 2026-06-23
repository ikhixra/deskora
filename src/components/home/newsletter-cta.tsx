import { NewsletterForm } from "@/components/home/newsletter-form";
import { FadeIn } from "@/components/motion/reveal";

export function NewsletterCta() {
  return (
    <section className="container py-20 sm:py-28">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/40 blur-[100px]"
          />
          <div className="relative mx-auto max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ring">
              The Deskora newsletter
            </p>
            <h2 className="heading-display mt-3 text-3xl text-white sm:text-4xl">
              One great setup idea, every week
            </h2>
            <p className="mt-4 text-white/70">
              Join thousands of remote workers and students. Plus, get our free
              workspace setup guide the moment you subscribe.
            </p>
            <div className="mt-8 flex justify-center">
              <NewsletterForm cta="Get the guide" />
            </div>
            <p className="mt-4 text-xs text-white/40">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
