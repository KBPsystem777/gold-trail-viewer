import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fffbeb",
          500: "#d4af37",
          700: "#b8960f",
        },
        status: {
          settled: "#10b981",
          transit: "#3b82f6",
          flagged: "#ef4444",
        },
        gray: {
          50: "#f9fafb",
          900: "#111827",
        },
        ledger: {
          bg: "#1e293b",
          accent: "#6366f1",
        },
      },
    },
  },
  plugins: [],
};
export default config;
