/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        flowpay: {
          50: "#eef4ff",
          100: "#dbe6ff",
          200: "#bdd1ff",
          300: "#91b2ff",
          400: "#6087fb",
          500: "#3d63f5",
          600: "#2745ea",
          700: "#2034d3",
          800: "#1f2da9",
          900: "#1d2c85",
          950: "#0f1547",
        },
        ink: {
          50: "#f7f8fb",
          100: "#eef0f6",
          200: "#dfe3ec",
          300: "#c5ccd9",
          400: "#9aa3b4",
          500: "#6b7280",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#060a17",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 4px 12px rgba(15,23,42,0.06)",
        "card-hover": "0 2px 4px rgba(15,23,42,0.06), 0 12px 28px rgba(15,23,42,0.10)",
      },
      backgroundImage: {
        "app-gradient": "linear-gradient(180deg, #f5f7fb 0%, #eef2fa 100%)",
        "sidebar-gradient": "linear-gradient(180deg, #0f1547 0%, #0a0f38 100%)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse_dot: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "pulse-dot": "pulse_dot 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
