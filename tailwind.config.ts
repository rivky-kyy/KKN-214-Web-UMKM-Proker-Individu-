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
        // Palet Resmi Desa Temon Wetan
        "teal-official": "#008BA9",
        "teal-dark": "#006A82",
        "teal-deep": "#00414F",
        "teal-light": "#E6F7FA",

        "gold-official": "#D08E0D",
        "gold-dark": "#946200",
        "gold-light": "#FEF7E6",

        "emerald-official": "#00BA88",
        "emerald-dark": "#00966D",
        "emerald-light": "#E6FBF5",

        surface: "#F7FAFC",
        "surface-card": "#FFFFFF",
        "surface-muted": "#EDF4F7",

        ink: "#0F242A",
        muted: "#53707B",
        line: "#D8E5EB",

        // Backward compatibility mappings
        "green-950": "#00414F",
        "green-900": "#006A82",
        "green-800": "#008BA9",
        "green-100": "#E6F7FA",
        cream: "#F7FAFC",
        "cream-deep": "#EDF4F7",
        terracotta: "#D08E0D",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
