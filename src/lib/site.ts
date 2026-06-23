export const siteConfig = {
  name: "Deskora",
  title: "Deskora — Create a Workspace You Love",
  description:
    "Premium workspace inspiration and productivity blog. Discover desk setups, productivity tools, and curated Amazon finds to help you work smarter and feel better.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://deskora.com",
  ogImage: "/og.png",
  locale: "en_US",
  author: "Deskora Editorial",
  twitter: "@deskora",
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG ?? "deskora-20",
  keywords: [
    "home office setup",
    "desk setup ideas",
    "productivity workspace",
    "study desk inspiration",
    "desk accessories",
    "workspace organization",
    "amazon desk finds",
  ],
  nav: [
    { label: "Desk Setups", href: "/category/desk-setups" },
    { label: "Productivity", href: "/category/productivity" },
    { label: "Study Spaces", href: "/category/study-spaces" },
    { label: "Accessories", href: "/category/accessories" },
    { label: "Amazon Finds", href: "/category/amazon-finds" },
    { label: "Blog", href: "/blog" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
