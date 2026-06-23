"use client";

import { useState } from "react";
import { Check, Link2, Linkedin, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined"
      ? window.location.href
      : `https://deskora.com/blog/${slug}`;

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "Share on X",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Share on LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
  ];

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          className="grid h-9 w-9 place-items-center rounded-full border border-border bg-white text-slate transition-colors hover:border-ink/30 hover:text-ink"
        >
          <l.icon className="size-4" />
        </a>
      ))}
      <button
        onClick={copy}
        aria-label="Copy link"
        className={cn(
          "grid h-9 w-9 place-items-center rounded-full border transition-colors",
          copied
            ? "border-emerald-200 bg-emerald-50 text-emerald-600"
            : "border-border bg-white text-slate hover:border-ink/30 hover:text-ink",
        )}
      >
        {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
      </button>
    </div>
  );
}
