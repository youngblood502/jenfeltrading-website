import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        espresso: "#0E0C0A", // primary background — deep roasted espresso
        obsidian: "#181512", // cards
        husk: "#2E2924", // borders — sun-dried husk
        gold: "#D99B26", // harvest gold
        amber: "#F5B041", // soft amber
        sage: "#4A7C59", // highland sage
        parchment: "#F6F2EA", // parchment white
        oat: "#B8AFA6", // muted oat
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { eyebrow: "0.28em" },
      boxShadow: {
        glow: "0 0 0 1px rgba(217,155,38,.5), 0 10px 40px -10px rgba(217,155,38,.65)",
        card: "0 30px 80px -30px rgba(0,0,0,.8)",
      },
      keyframes: {
        pulseDot: {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
        wheel: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(10px)", opacity: "0" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.8s cubic-bezier(0,0,.2,1) infinite",
        wheel: "wheel 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
