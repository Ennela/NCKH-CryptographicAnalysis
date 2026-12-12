/** @type {import('tailwindcss').Config} */
// Palette taken from the team's HTML/CSS mockup (branch `frontend-hieu`,
// "HTML & CSS demo/index.css"): slate page, slate-800 panels, slate-600
// borders, blue accent, amber dashed forecast line.
//
// Every themed color is an RGB triplet CSS variable defined in
// app/globals.css: `:root` holds the light theme, `.dark` (on <html>) the
// original dark mockup. `rgb(var(--x) / <alpha-value>)` keeps opacity
// modifiers such as `bg-down/10` and `border-line/40` working.
const themed = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: themed("page"),
        panel: themed("panel"),
        inset: themed("inset"),
        line: themed("line"),
        muted: themed("muted"),
        // Text levels: fg = headings/values, fg-2 = body, fg-3 = secondary, fg-4 = hints.
        fg: {
          DEFAULT: themed("fg"),
          2: themed("fg-2"),
          3: themed("fg-3"),
          4: themed("fg-4"),
        },
        accent: "#2563EB",
        accentHover: "#1E40AF",
        accentSoft: themed("accent-soft"),
        forecast: themed("forecast"),
        up: themed("up"),
        down: themed("down"),
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
