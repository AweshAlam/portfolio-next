import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class", // Crucial: This tells Tailwind to look for the .dark class
  theme: {
    extend: {
      // You can leave this empty for now
    },
  },
  plugins: [],
};

export default config;