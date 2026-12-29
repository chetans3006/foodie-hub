module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Tomato orange from the Foodie Hub logo. 500 is for accents and large
        // shapes, 600+ is dark enough to carry white text.
        brand: {
          50: "#FFF1EA",
          100: "#FFDFD0",
          200: "#FFC0A3",
          400: "#FA8455",
          500: "#F4622A",
          600: "#CF4409",
          700: "#A83606",
        },
        cream: {
          50: "#FFFBF5",
          100: "#FDF4E7",
          200: "#F8E8D2",
          300: "#EFD9BB",
        },
        ink: {
          DEFAULT: "#26201C",
          800: "#362E29",
          600: "#5F554D",
          500: "#756A61",
        },
        leaf: { DEFAULT: "#1D7A4C", 50: "#E8F5EE" },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ["Figtree", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(74,45,20,.05), 0 6px 20px -8px rgba(74,45,20,.12)",
        lift: "0 2px 4px rgba(74,45,20,.05), 0 20px 36px -14px rgba(74,45,20,.26)",
      },
    },
  },
  plugins: [],
};
