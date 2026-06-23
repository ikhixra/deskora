import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/categories";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";

export function FeaturedCategories() {
  return (
    <section className="container py-20 sm:py-28">
      <FadeIn className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Browse by space</p>
          <h2 className="heading-display mt-2 text-3xl sm:text-4xl">
            Find your corner of the internet
          </h2>
        </div>
        <Link
          href="/blog"
          className="text-sm font-medium text-accent hover:underline"
        >
          See all articles →
        </Link>
      </FadeIn>

      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <StaggerItem key={c.slug} className={i === 0 ? "lg:col-span-2" : ""}>
            <Link
              href={`/category/${c.slug}`}
              className={`group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-soft transition-all hover:shadow-lift`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${c.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {String(i + 1).padStart(2, "0")} · {c.tagline}
                </span>
                <h3 className="heading-display mt-3 text-xl">{c.name}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {c.description}
                </p>
              </div>
              <span className="relative mt-6 inline-flex items-center gap-1 text-sm font-medium text-ink">
                Explore
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
