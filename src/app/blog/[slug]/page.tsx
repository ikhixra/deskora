import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { categoryMap } from "@/lib/categories";
import { extractToc } from "@/lib/toc";
import { absoluteUrl, formatDate } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { MDXContent } from "@/components/mdx/mdx-content";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { ShareButtons } from "@/components/blog/share-buttons";
import { ArticleCard } from "@/components/blog/article-card";


export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.authorMeta.name }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.authorMeta.name],
      images: [{ url: post.cover, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const category = categoryMap[post.category];
  const toc = extractToc(post.content);
  const related = getRelatedPosts(post);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.cover,
    datePublished: new Date(post.date).toISOString(),
    author: { "@type": "Person", name: post.authorMeta.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Blog", item: absoluteUrl("/blog") },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: absoluteUrl(`/category/${category.slug}`),
      },
      { "@type": "ListItem", position: 3, name: post.title },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="container py-12 sm:py-16">
        {/* Header */}
        <div className="mx-auto max-w-3xl">
          <Link
            href={`/category/${category.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            <ArrowLeft className="size-3.5" /> {category.name}
          </Link>
          <h1 className="heading-display mt-4 text-3xl leading-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <div className="flex items-center gap-3">
              <Image
                src={post.authorMeta.avatar}
                alt={post.authorMeta.name}
                width={40}
                height={40}
                className="size-10 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-medium text-ink">{post.authorMeta.name}</p>
                <p className="flex items-center gap-2 text-muted">
                  {formatDate(post.date)}
                  <span className="h-1 w-1 rounded-full bg-border" />
                  <Clock className="size-3" /> {post.readingTime}
                </p>
              </div>
            </div>
            <ShareButtons title={post.title} slug={post.slug} />
          </div>
        </div>

        {/* Cover */}
        <div className="relative mx-auto mt-8 aspect-[16/9] max-w-4xl overflow-hidden rounded-3xl bg-mist ring-1 ring-border">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Body + TOC */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-[1fr_240px]">
          <div className="min-w-0 max-w-2xl">
    
            <div className="prose-deskora">
              <MDXContent source={post.content} />
            </div>

            <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-mist px-3 py-1 text-xs text-slate"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents items={toc} />
            </div>
          </aside>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-mist py-20">
          <div className="container">
            <h2 className="heading-display text-2xl sm:text-3xl">Keep reading</h2>
            <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ArticleCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
