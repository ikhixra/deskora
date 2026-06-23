import Image from "next/image";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { withAffiliateTag } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

interface ProductCardProps {
  name: string;
  image: string;
  price: string;
  rating?: number;
  highlight: string;
  url: string;
}

export function ProductCard({
  name,
  image,
  price,
  rating = 4.5,
  highlight,
  url,
}: ProductCardProps) {
  const href = withAffiliateTag(url, siteConfig.amazonTag);
  return (
    <div className="group not-prose my-8 flex flex-col gap-5 rounded-2xl border border-border bg-white p-5 shadow-soft transition-all hover:shadow-lift sm:flex-row sm:items-center">
      <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-mist sm:h-28 sm:w-28">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, 112px"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="eyebrow">Editor's pick</span>
          <span className="flex items-center gap-1 text-xs font-medium text-ink">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {rating.toFixed(1)}
          </span>
        </div>
        <h4 className="mt-1 text-base font-semibold text-ink">{name}</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted">{highlight}</p>
      </div>

      <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
        <span className="text-lg font-semibold text-ink">{price}</span>
        <Button asChild variant="accent" size="sm">
          <a href={href} target="_blank" rel="nofollow sponsored noopener noreferrer">
            View on Amazon
          </a>
        </Button>
      </div>
    </div>
  );
}
