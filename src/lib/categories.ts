import type { Author, Category, CategorySlug } from "@/types";

export const categories: Category[] = [
  {
    slug: "desk-setups",
    name: "Desk Setups",
    tagline: "Build the desk",
    description:
      "Real desk setups from remote workers, developers, and creators — from minimal single-monitor builds to full battlestations.",
    accent: "from-indigo-500/15 to-indigo-500/0",
  },
  {
    slug: "productivity",
    name: "Productivity",
    tagline: "Work smarter",
    description:
      "Systems, tools, and habits that help you focus longer, ship faster, and protect your energy through the day.",
    accent: "from-emerald-500/15 to-emerald-500/0",
  },
  {
    slug: "study-spaces",
    name: "Study Spaces",
    tagline: "Focus better",
    description:
      "Calm, distraction-free study corners for students and lifelong learners — lighting, layout, and the right gear.",
    accent: "from-amber-500/15 to-amber-500/0",
  },
  {
    slug: "accessories",
    name: "Accessories",
    tagline: "The details",
    description:
      "Keyboards, lamps, cable management, mats, and the small upgrades that make a workspace feel finished.",
    accent: "from-rose-500/15 to-rose-500/0",
  },
  {
    slug: "amazon-finds",
    name: "Amazon Finds",
    tagline: "Curated picks",
    description:
      "Tested, well-reviewed workspace gear worth your money — hand-picked Amazon recommendations, no filler.",
    accent: "from-sky-500/15 to-sky-500/0",
  },
];

export const categoryMap: Record<CategorySlug, Category> = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export const authors: Record<string, Author> = {
  "deskora-editorial": {
    name: "Deskora Editorial",
    role: "Workspace curators",
    avatar:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=200&q=80",
  },
  "maya-rao": {
    name: "Maya Rao",
    role: "Remote work writer",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  "leo-fischer": {
    name: "Leo Fischer",
    role: "Developer & setup nerd",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
};

export function getAuthor(key: string): Author {
  return authors[key] ?? authors["deskora-editorial"];
}
