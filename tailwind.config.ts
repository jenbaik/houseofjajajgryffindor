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
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "bounce-slow": "bounceSlow 3s ease-in-out infinite",
        "fade-in": "fadeIn 0.2s ease-out forwards",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        pulseGold: {
          "0%, 100%": {
            boxShadow: "0 0 15px rgba(255,215,0,0.3), 0 0 30px rgba(255,215,0,0.15)",
            borderColor: "#ffd700",
          },
          "50%": {
            boxShadow: "0 0 25px rgba(255,215,0,0.6), 0 0 50px rgba(255,215,0,0.3)",
            borderColor: "#ffec6e",
          },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(-4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
