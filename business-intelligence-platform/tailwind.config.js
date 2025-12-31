/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "#e5e7eb",
        input: "#e5e7eb",
        ring: "#2B6D63",
        background: "#ffffff",
        foreground: "#111418",
        primary: {
          DEFAULT: "#2B6D63",
          hover: "#20524b",
          light: "#e0f2f1",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#00A19B",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#f1f5f9",
          foreground: "#111418",
          blue: "#016BA3",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#f1f5f9",
          foreground: "#64748b",
        },
        popover: {
          DEFAULT: "#ffffff",
          foreground: "#111418",
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#111418",
        },
        "saip-grey": "#8E8E8E",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "border-light": "#e5e7eb",
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
        xl: "0.75rem",
        "2xl": "1rem",
      },
      fontFamily: {
        sans: ["29LT Bukra", "Public Sans", "Noto Sans Arabic", "sans-serif"],
        display: ["29LT Bukra", "Public Sans", "Noto Sans Arabic", "sans-serif"],
        body: ["29LT Bukra", "Public Sans", "Noto Sans Arabic", "sans-serif"],
      },
    },
  },
  plugins: [],
}
