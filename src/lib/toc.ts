import type { TocItem } from "@/components/blog/table-of-contents";

/** Mirror of rehype-slug's GitHub-style slugger (simplified). */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

/** Extract h2/h3 headings from raw MDX, skipping fenced code blocks. */
export function extractToc(source: string): TocItem[] {
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of source.split("\n")) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/\*\*|__|`/g, "").trim();
      items.push({ id: slugify(text), text, level });
    }
  }
  return items;
}
