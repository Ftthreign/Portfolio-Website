/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["index.html", "certificates.html"],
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
      },
      keyframes: {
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
