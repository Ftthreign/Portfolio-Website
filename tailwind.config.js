/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "index.html",
    "certificates.html",
    "dashboard.html",
    "./dist/js/**/*.js"
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        obsidian: {
          bg: "var(--obsidian-bg)",
          surface: "var(--obsidian-surface)",
          elevated: "var(--obsidian-elevated)",
          border: "var(--obsidian-border)",
          "border-active": "var(--obsidian-border-active)",
        },
        electric: {
          indigo: "#6366F1",
          cyan: "#06B6D4",
          emerald: "#10B981",
        }
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in-down": "fadeInDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "slow-pulse": "slowPulse 8s ease-in-out infinite",
        "pulse-fast": "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        spin: "spin 1s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(15px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: 0, transform: "translateY(-15px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        slowPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.03)", opacity: "0.95" },
        },
        spin: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        }
      },
    },
  },
  plugins: [],
};
