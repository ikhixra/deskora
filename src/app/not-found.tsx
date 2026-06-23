import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="heading-display mt-3 text-4xl sm:text-5xl">This desk doesn't exist</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you're looking for moved or never shipped. Let's get you back to something useful.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild variant="accent"><Link href="/">Back home</Link></Button>
        <Button asChild variant="outline"><Link href="/blog">Browse the blog</Link></Button>
      </div>
    </div>
  );
}
