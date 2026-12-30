const colors = require("tailwindcss/colors");

// Warm "persimmon" brand scale.
const persimmon = {
  50: "#FFF4EE", 100: "#FFE5D6", 200: "#FFC6A8", 300: "#FFA477", 400: "#F97F48",
  500: "#EA5A2A", 600: "#D2461A", 700: "#AE3715", 800: "#8B2E17", 900: "#712916", 950: "#3D1208",
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  blocklist: ["overline"],
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Bricolage Grotesque"', '"Manrope"', "sans-serif"],
      },
      colors: {
        // Cool hues are remapped to the warm palette so no blue tones appear anywhere.
        indigo: persimmon,
        violet: colors.rose,
        cyan: colors.amber,
        blue: colors.stone,
        sky: colors.orange,
        teal: colors.lime,
        pink: colors.rose,
        fuchsia: colors.rose,
        slate: colors.stone,
        primary: { DEFAULT: "#EA5A2A", light: "#F47B45", dark: "#C9461B" },
        secondary: "#3A3532",
        accent: "#7A9A6B",
        success: "#2F9E6E",
        warning: "#E0A21B",
        danger: "#D64545",
        info: "#B07D4F",
        canvas: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
      },
      borderRadius: { card: "24px", panel: "18px", field: "12px" },
      boxShadow: {
        neu: "var(--neu)",
        "neu-sm": "var(--neu-sm)",
        "neu-in": "var(--neu-in)",
        "neu-hover": "var(--neu-hover)",
        glass: "var(--glass-shadow)",
        glow: "0 12px 26px -10px rgba(234,90,42,.65)",
      },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: { shimmer: "shimmer 1.6s infinite" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
