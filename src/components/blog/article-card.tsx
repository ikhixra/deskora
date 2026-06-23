import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { Post } from "@/types";
import { categoryMap } from "@/lib/categories";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  const category = categoryMap[post.category];
  return (
    <article className="group h-full">
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-mist ring-1 ring-border">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink backdrop-blur">
            {category.name}
          </span>
        </div>

        <div className="flex flex-1 flex-col pt-4">
          <h3 className="heading-display text-lg leading-snug transition-colors group-hover:text-accent">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {post.description}
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs text-muted">
            <span>{formatDate(post.date)}</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {post.readingTime}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
