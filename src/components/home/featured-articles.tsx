import { getFeaturedPosts } from "@/lib/posts";
import { ArticleCard } from "@/components/blog/article-card";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";

export function FeaturedArticles() {
  const posts = getFeaturedPosts(3);
  if (!posts.length) return null;

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container">
        <FadeIn>
          <p className="eyebrow">Editor's desk</p>
          <h2 className="heading-display mt-2 text-3xl sm:text-4xl">Featured reads</h2>
        </FadeIn>

        <Stagger className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <StaggerItem key={post.slug}>
              <ArticleCard post={post} priority={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
