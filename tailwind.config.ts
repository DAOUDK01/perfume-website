import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Headings previously used `font-serif`; they now share the brand
        // sans so the whole site reads as one light, editorial typeface.
        serif: ["var(--font-brand)", '"Helvetica Neue"', "Arial", "sans-serif"],
        sans: ["var(--font-brand)", '"Helvetica Neue"', "Arial", "sans-serif"],
        agrandir: ["Agrandir", "system-ui", "sans-serif"],
      },
      colors: {
        black: "#000000",
        white: "#ffffff",
        background: "#f4f4f2",
        foreground: "#0a0a0a",
        muted: "#6b6c67",
        soft: "#ecebe7",
        line: "rgba(10, 10, 10, 0.12)",
        gray: {
          50: "#f9f9f9",
          100: "#f3f3f3",
          200: "#e8e8e8",
          300: "#dcdcdc",
          400: "#999999",
          500: "#666666",
          600: "#444444",
          700: "#222222",
          800: "#1a1a1a",
          900: "#111111",
        },
      },
      letterSpacing: {
        normal: "0em",
        wide: "0.05em",
        widest: "0.1em",
        label: "0.14em",
        display: "-0.03em",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(.22, 1, .36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
