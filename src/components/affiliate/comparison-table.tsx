import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { withAffiliateTag } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export interface ComparisonRow {
  name: string;
  best: string;
  price: string;
  specs: string[];
  url: string;
}

export function ComparisonTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ComparisonRow[];
}) {
  return (
    <div className="not-prose my-10 overflow-x-auto rounded-2xl border border-border shadow-soft">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-mist text-left">
            <th className="px-5 py-4 font-semibold text-ink">Product</th>
            {columns.map((c) => (
              <th key={c} className="px-5 py-4 font-medium text-slate">{c}</th>
            ))}
            <th className="px-5 py-4" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-border align-top">
              <td className="px-5 py-4">
                <p className="font-semibold text-ink">{row.name}</p>
                <p className="mt-0.5 text-xs text-accent">{row.best}</p>
                <p className="mt-1 text-sm font-medium text-ink">{row.price}</p>
              </td>
              {row.specs.map((spec, i) => (
                <td key={i} className="px-5 py-4 text-slate">
                  {spec === "yes" ? (
                    <Check className="size-4 text-emerald-500" />
                  ) : spec === "no" ? (
                    <Minus className="size-4 text-muted" />
                  ) : (
                    spec
                  )}
                </td>
              ))}
              <td className="px-5 py-4">
                <Button asChild size="sm" variant="outline">
                  <a
                    href={withAffiliateTag(row.url, siteConfig.amazonTag)}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                  >
                    Check price
                  </a>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
