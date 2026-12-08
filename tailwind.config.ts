import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: "var(--bg)", panel: "var(--panel)", ink: "var(--ink)", mute: "var(--mute)", line: "var(--line)", sig: "var(--sig)", ok: "var(--ok)", bad: "var(--bad)" },
    fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"], mono: ["var(--font-mono)", "ui-monospace", "monospace"] },
    transitionTimingFunction: { snap: "cubic-bezier(0.22, 1, 0.36, 1)" },
  } },
} satisfies Config;
