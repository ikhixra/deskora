import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pins the workspace root so Next doesn't get confused by stray lockfiles.
  outputFileTracingRoot: __dirname,
  images: {
    // Local dev sometimes can't reach Unsplash through the optimizer (timeouts).
    // unoptimized lets the browser load images directly. For best Core Web Vitals
    // on Vercel, set this to false in production.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'm.media-amazon.com' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

export default nextConfig;
