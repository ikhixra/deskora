export type CategorySlug =
  | "desk-setups"
  | "productivity"
  | "study-spaces"
  | "accessories"
  | "amazon-finds";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  /** Tailwind gradient utility for the category chip/cover. */
  accent: string;
}

export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface PostFrontmatter {
  title: string;
  description: string;
  category: CategorySlug;
  tags: string[];
  cover: string;
  date: string;
  author: string;
  featured?: boolean;
  trending?: boolean;
}

export interface Post extends PostFrontmatter {
  slug: string;
  content: string;
  readingTime: string;
  authorMeta: Author;
}

export interface ProductRec {
  name: string;
  image: string;
  price: string;
  rating: number;
  highlight: string;
  url: string;
}
