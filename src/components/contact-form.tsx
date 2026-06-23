"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const valid =
    form.name.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.message.trim().length > 4;

  const submit = async () => {
    if (!valid) return;
    setState("loading");
    // Wire to your handler: /api/contact, Resend, Formspree, etc.
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
  };

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <Check className="size-6" />
        </div>
        <h3 className="heading-display mt-4 text-lg">Message sent</h3>
        <p className="mt-1 text-sm text-muted">
          Thanks for reaching out — we usually reply within a couple of days.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Name</label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Email</label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@workspace.com"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">Message</label>
        <Textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Pitch a collab, suggest gear to review, or just say hi…"
        />
      </div>
      <Button
        onClick={submit}
        variant="accent"
        size="lg"
        disabled={!valid || state === "loading"}
        className="w-full sm:w-auto"
      >
        {state === "loading" ? <Loader2 className="size-4 animate-spin" /> : "Send message"}
      </Button>
    </div>
  );
}
