import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: c("bg"), ink: c("ink"), muted: c("muted"), accent: c("accent") },
    fontFamily: { display: ["'Big Shoulders Display'", "Impact", "sans-serif"], body: ["Barlow", "system-ui", "sans-serif"] },
  } },
} satisfies Config;
