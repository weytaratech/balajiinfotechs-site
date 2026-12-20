import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a1f3a",
          deep: "#071426",
          2: "#102a4c",
          3: "#0d3b66",
        },
        brand: {
          blue: "#0071c5",
          dark: "#005a9e",
          light: "#4aa3e0",
          red: "#c8102e",
        },
        ink: "#1b2733",
        clay: "#d9a79e",
        cream: "#f6efe5",
        skate: {
          ink: "#17140f",
          red: "#c8203a",
          clay: "#d9a79e",
          cream: "#f6efe5",
        },
        mist: "#f4f7fb",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "'Archivo Black'", "'Arial Black'", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(10,31,58,.08)",
        lift: "0 24px 55px rgba(10,31,58,.16)",
      },
    },
  },
  plugins: [],
};

export default config;
