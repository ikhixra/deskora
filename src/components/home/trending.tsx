import Image from "next/image";
import Link from "next/link";
import { getTrendingPosts } from "@/lib/posts";
import { categoryMap } from "@/lib/categories";
import { FadeIn } from "@/components/motion/reveal";

export function Trending() {
  const posts = getTrendingPosts(4);
  if (!posts.length) return null;

  return (
    <section className="container py-20 sm:py-28">
      <FadeIn>
        <p className="eyebrow">Right now</p>
        <h2 className="heading-display mt-2 text-3xl sm:text-4xl">
          Trending workspace ideas
        </h2>
      </FadeIn>

      <div className="mt-12 divide-y divide-border border-y border-border">
        {posts.map((post, i) => (
          <FadeIn key={post.slug} delay={i * 0.05}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex items-center gap-5 py-5 transition-colors"
            >
              <span className="hidden font-mono text-sm text-muted sm:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-mist sm:block">
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  sizes="96px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-mono text-[11px] uppercase tracking-wide text-accent">
                  {categoryMap[post.category].name}
                </span>
                <h3 className="mt-1 truncate text-base font-semibold text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
              </div>
              <span className="hidden shrink-0 text-sm text-muted md:block">
                {post.readingTime}
              </span>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
