import { MDXRemote } from "next-mdx-remote-client/rsc";
import Image from "next/image";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { ProductCard } from "@/components/affiliate/product-card";
import { AffiliateDisclosure } from "@/components/affiliate/affiliate-disclosure";
import { ComparisonTable } from "@/components/affiliate/comparison-table";

const components = {
  ProductCard,
  AffiliateDisclosure,
  ComparisonTable,
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <Image
      src={(props.src as string) ?? ""}
      alt={props.alt ?? ""}
      width={1200}
      height={700}
      className="my-8 w-full rounded-2xl shadow-soft"
    />
  ),
};

export function MDXContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      onError={MDXError}
      options={{
        parseFrontmatter: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            rehypeSlug,
            [
              rehypeAutolinkHeadings,
              { behavior: "append", properties: { className: ["anchor"], ariaHidden: true, tabIndex: -1 } },
            ],
          ],
        },
      }}
    />
  );
}

function MDXError({ error }: { error: Error }) {
  return (
    <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
      This article failed to render: {error.message}
    </p>
  );
}
