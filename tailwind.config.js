/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        "ink-2": "#121B2E",
        steel: "#F4F6F8",
        "steel-2": "#E8ECF1",
        cobalt: "#2A5CFF",
        "cobalt-2": "#1A3FCC",
        amber: "#FFB020",
        slate: "#5B6472",
        line: "#D8DEE6",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "34px 34px",
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      boxShadow: {
        card: "0 1px 0 rgba(11,18,32,0.04), 0 12px 24px -12px rgba(11,18,32,0.18)",
      },
    },
  },
  plugins: [],
};
