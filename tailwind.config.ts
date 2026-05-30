import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-noto-kr)", "sans-serif"],
        serif: ["var(--font-dm-serif)", "serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      colors: {
        navy: {
          DEFAULT: "#0D2B5C",
          2: "#1A3D7A",
          3: "#1E4D96",
        },
        gold: {
          DEFAULT: "#C8A84B",
          light: "#F0D080",
        },
        brand: {
          blue: "#2563EB",
          "blue-2": "#3B82F6",
          "blue-3": "#DBEAFE",
        },
      },
      animation: {
        spin: "spin 1s linear infinite",
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.4s ease forwards",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
