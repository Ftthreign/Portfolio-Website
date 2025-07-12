/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["index.html", "certificates.html"],
  safelist: [
    "bg-green-500",
    "text-green-700",
    "bg-green-100",
    "animate-pulse",
    "bg-blue-500",
    "text-blue-700",
    "bg-blue-100",
    "bg-gray-500",
    "text-gray-700",
    "bg-gray-100",
    "bg-gradient-to-r",
    "from-indigo-500",
    "to-purple-500",
    "from-blue-500",
    "to-cyan-500",
    "from-green-500",
    "to-emerald-500",
    "from-orange-500",
    "to-red-500",
    "from-purple-500",
    "to-pink-500",
    "bg-green-500",
    "bg-blue-500",
    "bg-gray-500",
    "text-blue-700",
    "text-gray-700",
    "text-green-300",
    "text-blue-300",
    "text-gray-300",
    "bg-green-100",
    "bg-blue-100",
    "bg-gray-100",
    "dark:bg-green-900/30",
    "dark:bg-blue-900/30",
    "dark:bg-gray-900/30",
    "animate-pulse",
    "bg-gradient-to-r",
    "bg-gradient-to-br",
    "from-indigo-500",
    "to-purple-500",
    "group-hover:text-indigo-600",
    "dark:group-hover:text-indigo-400",
    "group-hover:scale-110",
    "group-hover:shadow-xl",
    "text-orange-600",
  ],
  darkMode: "class",
  theme: {
    extend: {
      typography: {
        neon: {
          css: {
            color: "#a6e3a1",
            textShadow: "0 0 5px #0ff, 0 0 10px #0ff",
          },
        },
      },
      fontFamily: {
        poppins: ["Poppins"],
      },
      colors: {
        primary: "#e11d48",
        secondary: "#047857",
        dark: "#374151",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s ease-out",
        "fade-in-down": "fadeInDown 0.8s ease-out",
        "svg-floating":
          "svg-floating 1.2s infinite cubic-bezier(0.250, 0.460, 0.450, 0.940) both",
        "svg-floating-sec":
          "svg-floating-sec 1.2s infinite cubic-bezier(0.250, 0.460, 0.450, 0.940) both",
        "entrance-nav":
          "entrance-nav  0.2s cubic-bezier(0.250, 0.460, 0.450, 0.940) both",
        pulse: "pulse 2s ease-in-out infinite",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: 0, transform: "translateY(-10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "svg-floating": {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "entrance-nav": {
          "0%": {
            transform: "translateX(100px)",
            opacity: 0,
          },
          "100%": {
            transform: "translateX(0)",
            opacity: 1,
          },
        },
        "svg-floating-sec": {
          "0%, 100%": { transform: "translateX(0) translateY(0)" },
          "50%": {
            transform: "translateX(-10px) translateY(-20px)",
          },
        },
      },
    },
  },
  plugins: [],
};
