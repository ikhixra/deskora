import { Hero } from "@/components/home/hero";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { FeaturedArticles } from "@/components/home/featured-articles";
import { Trending } from "@/components/home/trending";
import { Testimonials } from "@/components/home/testimonials";
import { NewsletterCta } from "@/components/home/newsletter-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <FeaturedArticles />
      <Trending />
      <Testimonials />
      <NewsletterCta />
    </>
  );
}
