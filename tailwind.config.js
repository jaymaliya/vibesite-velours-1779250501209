/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   "#E63946",
        secondary: "#ffb3b6",
        accent:    "#6fd8cc",
        surface:   "#141414",
        muted:     "#e4bebc",
        yellow:    "#FFD60A",
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body:    ["Inter", "sans-serif"],
      },
      borderRadius: {
        brand: "16px",
      },
      boxShadow: {
        brand:     "0 10px 30px rgba(230, 57, 70, 0.15)",
        "brand-lg": "0 20px 60px rgba(230, 57, 70, 0.25)",
        card:      "0 1px 3px rgba(0,0,0,0.07), 0 8px 24px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.10), 0 20px 48px rgba(0,0,0,0.08)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      animation: {
        "fade-up":    "fadeUp 0.6s cubic-bezier(0.4,0,0.2,1) both",
        "page-fade":  "pageFade 0.4s ease",
        "slide-in-right": "slideInRight 0.35s cubic-bezier(0.4,0,0.2,1) forwards",
        shimmer:      "shimmer 1.5s infinite",
        "pulse-glow": "pulseGlow 2.4s ease infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        pageFade: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(60px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(230, 57, 70, 0.4)" },
          "50%":      { boxShadow: "0 0 0 10px rgba(230, 57, 70, 0)" },
        },
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
    },
  },
  plugins: [],
};