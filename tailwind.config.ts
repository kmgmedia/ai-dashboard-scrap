import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(220 18% 8%)",
        card: "hsl(220 15% 12%)",
        "card-border": "hsl(220 15% 20%)",
        primary: "hsl(188 94% 55%)",
        "primary-dim": "hsl(188 94% 55% / 0.15)",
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
