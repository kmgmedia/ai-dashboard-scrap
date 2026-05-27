import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(195 55% 97%)",
        card: "hsl(0 0% 100%)",
        "card-border": "hsl(199 58% 86%)",
        primary: "hsl(222 89% 56%)",
        "primary-dim": "hsl(222 89% 56% / 0.12)",
        muted: "hsl(215 20% 65%)",
        destructive: "hsl(0 84% 60%)",
        success: "hsl(142 71% 45%)",
        warning: "hsl(38 92% 50%)",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "'Fira Code'", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
