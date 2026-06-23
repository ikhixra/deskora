import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, categoryMap } from "@/lib/categories";
import { getPostsByCategory } from "@/lib/posts";
import type { CategorySlug } from "@/types";
import { ArticleCard } from "@/components/blog/article-card";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = categoryMap[category as CategorySlug];
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.description,
    alternates: { canonical: `/category/${cat.slug}` },
    openGraph: {
      title: `${cat.name} · Deskora`,
      description: cat.description,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = categoryMap[category as CategorySlug];
  if (!cat) notFound();

  const posts = getPostsByCategory(cat.slug);

  return (
    <div className="container py-16 sm:py-20">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">{cat.tagline}</p>
        <h1 className="heading-display mt-3 text-4xl sm:text-5xl">{cat.name}</h1>
        <p className="mt-4 text-lg text-muted">{cat.description}</p>
      </FadeIn>

      {posts.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          New {cat.name.toLowerCase()} guides are landing soon. Subscribe to be first.
        </p>
      ) : (
        <Stagger className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <StaggerItem key={post.slug}>
              <ArticleCard post={post} priority={i < 3} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}
