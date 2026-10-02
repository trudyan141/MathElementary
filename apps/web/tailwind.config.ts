import type { Config } from "tailwindcss";
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  safelist: [
    "admin-notice-error",
    "admin-notice-warning",
    "admin-notice-success",
    "admin-notice-neutral",
    "admin-badge-error",
    "admin-badge-warning",
    "admin-badge-success",
    "admin-badge-neutral",
  ],
  theme: {
    extend: {
      colors: {
        success: {
          DEFAULT: token("success"),
          subtle: token("success-subtle"),
          foreground: token("success-foreground"),
        },
        warning: {
          DEFAULT: token("warning"),
          subtle: token("warning-subtle"),
          foreground: token("warning-foreground"),
        },
        error: {
          DEFAULT: token("error"),
          subtle: token("error-subtle"),
          foreground: token("error-foreground"),
        },
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        background: token("background"),
        foreground: token("foreground"),
        brand: token("primary"),
        canvas: token("background"),
        primary: {
          DEFAULT: token("primary"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        destructive: {
          DEFAULT: token("destructive"),
          foreground: token("destructive-foreground"),
        },
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
        popover: {
          DEFAULT: token("popover"),
          foreground: token("popover-foreground"),
        },
        card: { DEFAULT: token("card"), foreground: token("card-foreground") },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: { soft: "0 1px 3px rgb(15 23 42 / 4%)" },
    },
  },
  plugins: [],
} satisfies Config;
