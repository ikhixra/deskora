"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  });

  return (
    <section className="relative overflow-hidden">
      {/* signature: soft indigo glow + faint desk grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="container relative pb-8 pt-20 text-center sm:pt-28">
        <motion.div {...rise(0)} className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-white/70 px-3.5 py-1.5 text-xs font-medium text-slate backdrop-blur">
          <Sparkles className="size-3.5 text-accent" />
          Curated workspace inspiration, weekly
        </motion.div>

        <motion.h1
          {...rise(0.08)}
          className="heading-display mx-auto mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-6xl"
        >
          Create a workspace
          <br />
          <span className="bg-gradient-to-r from-ink via-accent to-ink bg-clip-text text-transparent">
            you love
          </span>
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted"
        >
          Discover desk setups, productivity tools, and workspace inspiration —
          curated to help you work smarter and feel better.
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild variant="accent" size="lg">
            <Link href="/category/desk-setups">
              Explore setups <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/blog">Latest guides</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.3 }}
        className="container relative mt-8"
      >
        <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-3xl border border-border bg-mist shadow-lift">
          <Image
            src="https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1600&q=80"
            alt="A modern desk setup with a laptop, monitor, warm lamp, mechanical keyboard, and a small plant"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
