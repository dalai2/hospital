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
        primary: {
          DEFAULT: "#86af74",
          dark: "#6b8d5a",
        },
        secondary: {
          DEFAULT: "#2a4f6e",
          dark: "#1e3a52",
        },
        heading: {
          DEFAULT: "#0e204d",
        },
        body: {
          DEFAULT: "#848e9f",
        },
        gray: {
          DEFAULT: "#f9f9f9",
        },
        dark: {
          DEFAULT: "#222222",
        },
      },
      fontFamily: {
        sans: ["var(--font-quicksand)", "var(--font-roboto)", "sans-serif"],
        primary: ["var(--font-quicksand)", "sans-serif"],
        secondary: ["var(--font-roboto)", "sans-serif"],
      },
      fontSize: {
        base: "14px",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
      },
      maxWidth: {
        "1300": "1300px",
      },
      animation: {
        "translate-header": "translateHeader 0.8s",
      },
      keyframes: {
        translateHeader: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

