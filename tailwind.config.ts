import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "green-950": "#123B2A",
        "green-900": "#174C36",
        "green-800": "#1C6244",
        "green-100": "#E6F1EA",
        cream: "#FBF7EE",
        "cream-deep": "#F2EADB",
        terracotta: "#BD643F",
        ink: "#1D2722",
        muted: "#68746E",
        line: "#DDE3DF",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
