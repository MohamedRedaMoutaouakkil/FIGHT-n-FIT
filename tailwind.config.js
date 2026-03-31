/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gym: {
          yellow: "#FFD700",
          amber: "#FFC107",
          white: "#FFFFFF",
          black: "#0A0A0A",
          charcoal: "#1A1A1A",
          gray: "#2C2C2C",
        },
      },
      fontFamily: {
        display: ["Bebas Neue", "Anton", "sans-serif"],
        body: ["Inter", "Poppins", "sans-serif"],
      },
      boxShadow: {
        yellow: "0 0 0 1px rgba(255, 215, 0, 0.7), 0 8px 28px rgba(255, 215, 0, 0.2)",
      },
      backgroundImage: {
        hero:
          "radial-gradient(circle at 20% 20%, rgba(255, 215, 0, 0.12), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255, 215, 0, 0.09), transparent 35%), linear-gradient(145deg, #0A0A0A 20%, #111 70%, #1A1A1A 100%)",
      },
    },
  },
  plugins: [],
};
