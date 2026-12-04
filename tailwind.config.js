/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        surface2: "var(--surface-2)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        ember: "var(--a)",
        lav: "var(--b)",
        apricot: "var(--c)",
        onacc: "var(--on)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "nb-sm": "3px 3px 0 var(--shadow)",
        nb: "5px 5px 0 var(--shadow)",
        "nb-lg": "8px 8px 0 var(--shadow)",
      },
    },
  },
  plugins: [],
};
