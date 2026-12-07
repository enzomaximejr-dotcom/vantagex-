import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        raised: "rgb(var(--raised) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        mute: "rgb(var(--mute) / <alpha-value>)",
        // five-level signal palette
        xsell: "rgb(var(--xsell) / <alpha-value>)",
        sell: "rgb(var(--sell) / <alpha-value>)",
        wait: "rgb(var(--wait) / <alpha-value>)",
        buy: "rgb(var(--buy) / <alpha-value>)",
        xbuy: "rgb(var(--xbuy) / <alpha-value>)",
      },
      fontFamily: { sans: ["var(--font-sans)"], mono: ["var(--font-mono)"] },
    },
  },
  plugins: [],
};
export default config;
