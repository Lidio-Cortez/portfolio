/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // O tema é controlado pela classe "dark" no <html> (botão sol/lua)
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: { DEFAULT: "#07090e", 900: "#0b0e15", 800: "#10141d", 700: "#1a1f2b" },
        // Cor de destaque (âmbar). Para mudar a cor do site inteiro, muda só aqui.
        accent: { DEFAULT: "#f5a524", soft: "#fde7bf", deep: "#b45309" },
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        pulseDot: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
