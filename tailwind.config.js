/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          bg: "#090B09",
          subtle: "#111510",
          card: "#151C16",
          elevated: "#1D241E",
          border: "#293329",
          borderHover: "#455230",
        },
        olive: {
          DEFAULT: "#637545",
          primary: "#637545",
          hover: "#728750",
          muted: "#455230",
        },
        sage: {
          primary: "#9BA685",
          secondary: "#637545",
          muted: "#455230",
          dark: "#293329",
        },
        content: {
          primary: "#F1F2EC",
          secondary: "#A3A99F",
          muted: "#757D71",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Space Grotesk", "sans-serif"],
        body: ["var(--font-body)", "Manrope", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
