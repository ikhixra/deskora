import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{md,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        // Deskora brand tokens
        ink: "#111827", // primary
        slate: "#374151", // secondary
        accent: {
          DEFAULT: "#6366F1", // indigo
          soft: "#EEF0FF",
          ring: "#C7CBFF",
        },
        mist: "#F8FAFC", // section background
        border: "#E8EBF0",
        muted: "#6B7280",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "var(--font-inter)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17,24,39,0.04), 0 8px 24px rgba(17,24,39,0.06)",
        lift: "0 2px 4px rgba(17,24,39,0.05), 0 18px 40px rgba(17,24,39,0.10)",
        glow: "0 0 0 1px rgba(99,102,241,0.18), 0 18px 48px rgba(99,102,241,0.18)",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(17,24,39,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,39,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
