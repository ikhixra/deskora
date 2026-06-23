import { Info } from "lucide-react";

export function AffiliateDisclosure({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-xs text-muted">
        This page contains affiliate links. We may earn a commission at no extra cost to you.
      </p>
    );
  }
  return (
    <div className="not-prose my-8 flex gap-3 rounded-2xl border border-border bg-mist p-4">
      <Info className="mt-0.5 size-4 shrink-0 text-accent" />
      <p className="text-sm leading-relaxed text-slate">
        <span className="font-semibold text-ink">Affiliate disclosure.</span> Some links
        in this article are affiliate links. If you buy through them, Deskora may earn a
        small commission — at no extra cost to you. We only recommend gear we'd put on our
        own desks.
      </p>
    </div>
  );
}
