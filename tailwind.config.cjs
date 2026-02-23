/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{svelte,ts}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Bricolage Grotesque", "ui-sans-serif", "system-ui"],
        body: ["Space Grotesk", "ui-sans-serif", "system-ui"],
      },
      colors: {
        ink: "#0f172a",
        fiesta: "#ff7a00",
        lime: "#a3e635",
        ocean: "#0ea5e9",
        blush: "#fb7185",
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 122, 0, 0.35)",
        card: "0 20px 50px rgba(15, 23, 42, 0.12)",
      },
    },
  },
  plugins: [],
};
