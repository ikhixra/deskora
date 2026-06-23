import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { BlogExplorer } from "@/components/blog/blog-explorer";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Desk setups, productivity systems, study spaces, and curated workspace gear — every Deskora guide in one place.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="container py-16 sm:py-20">
      <header className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">The Deskora blog</p>
        <h1 className="heading-display mt-3 text-4xl sm:text-5xl">
          Guides for a better workspace
        </h1>
        <p className="mt-4 text-lg text-muted">
          Setup breakdowns, honest gear reviews, and productivity systems — written
          for people who care about where they work.
        </p>
      </header>

      <div className="mt-14">
        <BlogExplorer posts={posts} />
      </div>
    </div>
  );
}
