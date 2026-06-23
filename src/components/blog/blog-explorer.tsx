"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Post } from "@/types";
import { categories } from "@/lib/categories";
import { Input } from "@/components/ui/input";
import { ArticleCard } from "@/components/blog/article-card";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;

export function BlogExplorer({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesCat = active === "all" || p.category === active;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [posts, query, active]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <Input
          placeholder="Search setups, tools, guides…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="h-12 pl-11"
          aria-label="Search articles"
        />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {[{ slug: "all", name: "All" }, ...categories].map((c) => (
          <button
            key={c.slug}
            onClick={() => {
              setActive(c.slug);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              active === c.slug
                ? "border-ink bg-ink text-white"
                : "border-border bg-white text-slate hover:border-ink/30",
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          No articles match that search yet. Try a different keyword.
        </p>
      ) : (
        <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, i) => (
            <ArticleCard key={post.slug} post={post} priority={i < 3} />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full border border-border bg-white px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-mist"
          >
            Load more articles
          </button>
        </div>
      )}
    </div>
  );
}
