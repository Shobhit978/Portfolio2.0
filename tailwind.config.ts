import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { background: "hsl(var(--background))", foreground: "hsl(var(--foreground))", muted: "hsl(var(--muted))", "muted-foreground": "hsl(var(--muted-foreground))", border: "hsl(var(--border))", card: "hsl(var(--card))" },
    fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
