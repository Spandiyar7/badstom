import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        bad: "12px 12px 0 #ff0000, -7px -6px 0 #00ff00",
        cheap: "0 0 18px 6px rgba(255,0,0,.55)",
      },
    },
  },
  plugins: [],
};

export default config;
