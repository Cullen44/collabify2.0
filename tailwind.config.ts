import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand primaries ───────────────────────────────────────────
        brand: {
          50:  "#f0f4ff",
          100: "#e0e9ff",
          200: "#c2d4ff",
          300: "#93b4ff",
          400: "#608aff",
          500: "#3b5fff",   // primary
          600: "#2341f5",
          700: "#1a30e1",
          800: "#1b29b5",
          900: "#1c278e",
          950: "#111755",
        },
        // ── Accent – electric violet ──────────────────────────────────
        accent: {
          50:  "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",   // accent
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },
        // ── Highlight – neon coral ────────────────────────────────────
        highlight: {
          50:  "#fff1f2",
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#fb7185",
          500: "#f43f5e",   // highlight / CTA
          600: "#e11d48",
          700: "#be123c",
          800: "#9f1239",
          900: "#881337",
          950: "#4c0519",
        },
        // ── Success / emerald ─────────────────────────────────────────
        success: {
          50:  "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        // ── Warning / amber ───────────────────────────────────────────
        warning: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        // ── Semantic aliases (consumed by shadcn-style components) ────
        background:    "hsl(var(--background))",
        foreground:    "hsl(var(--foreground))",
        card:          { DEFAULT: "hsl(var(--card))",          foreground: "hsl(var(--card-foreground))" },
        popover:       { DEFAULT: "hsl(var(--popover))",       foreground: "hsl(var(--popover-foreground))" },
        primary:       { DEFAULT: "hsl(var(--primary))",       foreground: "hsl(var(--primary-foreground))" },
        secondary:     { DEFAULT: "hsl(var(--secondary))",     foreground: "hsl(var(--secondary-foreground))" },
        muted:         { DEFAULT: "hsl(var(--muted))",         foreground: "hsl(var(--muted-foreground))" },
        destructive:   { DEFAULT: "hsl(var(--destructive))",   foreground: "hsl(var(--destructive-foreground))" },
        border:        "hsl(var(--border))",
        input:         "hsl(var(--input))",
        ring:          "hsl(var(--ring))",
        // ── Feature-pillar tints ──────────────────────────────────────
        flash:     { bg: "#fff7ed", text: "#c2410c", border: "#fed7aa" },
        campaign:  { bg: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
        ugc:       { bg: "#f5f3ff", text: "#6d28d9", border: "#ddd6fe" },
        emerging:  { bg: "#ecfdf5", text: "#065f46", border: "#a7f3d0" },
        match:     { bg: "#fdf4ff", text: "#86198f", border: "#f0abfc" },
      },
      fontFamily: {
        sans:  ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono:  ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg:  "var(--radius)",
        md:  "calc(var(--radius) - 2px)",
        sm:  "calc(var(--radius) - 4px)",
        xl:  "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },
      boxShadow: {
        "brand-sm":  "0 1px 3px 0 hsl(226 100% 62% / .12), 0 1px 2px -1px hsl(226 100% 62% / .08)",
        "brand-md":  "0 4px 12px 0 hsl(226 100% 62% / .18), 0 2px 4px -2px hsl(226 100% 62% / .12)",
        "brand-lg":  "0 10px 30px -3px hsl(226 100% 62% / .22), 0 4px 8px -4px hsl(226 100% 62% / .14)",
        "card-hover":"0 8px 24px -4px hsl(226 100% 62% / .16)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up":   { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-in":        { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "slide-in-right": { from: { opacity: "0", transform: "translateX(20px)" }, to: { opacity: "1", transform: "translateX(0)" } },
        pulse:            { "0%, 100%": { opacity: "1" }, "50%": { opacity: ".5" } },
        shimmer:          { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "fade-in":        "fade-in 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        shimmer:          "shimmer 1.5s infinite linear",
      },
    },
  },
  plugins: [],
};

export default config;
