"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm({ cta = "Subscribe" }: { cta?: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const submit = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setState("loading");
    // Wire this to your provider (ConvertKit, Beehiiv, Resend, etc.)
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
  };

  if (state === "done") {
    return (
      <div className="flex items-center justify-center gap-2 rounded-full bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-700">
        <Check className="size-4" /> You're in. Check your inbox for the guide.
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
      <Input
        type="email"
        placeholder="you@workspace.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        aria-label="Email address"
        className="flex-1"
      />
      <Button onClick={submit} variant="accent" disabled={state === "loading"}>
        {state === "loading" ? <Loader2 className="size-4 animate-spin" /> : cta}
      </Button>
    </div>
  );
}
