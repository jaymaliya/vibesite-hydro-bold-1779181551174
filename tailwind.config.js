/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* ── Primary ── */
        primary: "#00677e",
        "primary-container": "#00d4ff",
        "primary-fixed": "#b4ebff",
        "primary-fixed-dim": "#3cd7ff",
        "on-primary": "#ffffff",
        "on-primary-fixed": "#001f27",
        "on-primary-fixed-variant": "#004e5f",
        "on-primary-container": "#00586b",

        /* ── Secondary ── */
        secondary: "#435b9f",
        "secondary-container": "#9cb4fe",
        "secondary-fixed": "#dbe1ff",
        "secondary-fixed-dim": "#b3c5ff",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#2a4486",
        "on-secondary-fixed": "#00174a",
        "on-secondary-fixed-variant": "#2a4386",

        /* ── Tertiary / Accent ── */
        tertiary: "#00696f",
        "tertiary-container": "#00d7e3",
        "tertiary-fixed": "#74f5ff",
        "tertiary-fixed-dim": "#00dbe7",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#00595e",
        "on-tertiary-fixed": "#002022",
        "on-tertiary-fixed-variant": "#004f54",
        accent: "#00696f",

        /* ── Background & Surface ── */
        background: "#f8f9fa",
        surface: "#f8f9fa",
        "surface-bright": "#f8f9fa",
        "surface-dim": "#d9dadb",
        "surface-tint": "#00677e",
        "surface-variant": "#e1e3e4",
        "surface-container": "#edeeef",
        "surface-container-low": "#f3f4f5",
        "surface-container-lowest": "#ffffff",
        "surface-container-high": "#e7e8e9",
        "surface-container-highest": "#e1e3e4",

        /* ── On-Surface ── */
        "on-background": "#191c1d",
        "on-surface": "#191c1d",
        "on-surface-variant": "#3c494e",

        /* ── Outline ── */
        outline: "#6c797f",
        "outline-variant": "#bbc9cf",

        /* ── Error ── */
        error: "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",

        /* ── Inverse ── */
        "inverse-primary": "#3cd7ff",
        "inverse-surface": "#2e3132",
        "inverse-on-surface": "#f0f1f2",
      },

      fontFamily: {
        heading: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },

      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" }],
        "display-md": ["2.75rem", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "800" }],
        "display-sm": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.015em", fontWeight: "700" }],
        "headline-lg": ["1.75rem", { lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-md": ["1.375rem", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-sm": ["1.125rem", { lineHeight: "1.4", fontWeight: "600" }],
        "label-lg": ["0.875rem", { lineHeight: "1.4", letterSpacing: "0.01em", fontWeight: "600" }],
        "label-md": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.02em", fontWeight: "600" }],
      },

      spacing: {
        xs: "4px",
        sm: "12px",
        md: "24px",
        lg: "48px",
        xl: "80px",
        gutter: "24px",
        "container-max": "1280px",
      },

      maxWidth: {
        brand: "1280px",
      },

      borderRadius: {
        brand: "4px",
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },

      boxShadow: {
        brand: "none",
        soft: "0 2px 12px rgba(0, 0, 0, 0.08)",
        card: "0 4px 24px rgba(0, 0, 0, 0.10)",
        "card-hover": "0 20px 48px rgba(0, 0, 0, 0.14)",
        lift: "0 8px 24px rgba(0, 0, 0, 0.18)",
        glow: "0 0 0 4px rgba(0, 103, 126, 0.25)",
      },

      keyframes: {
        pageFade: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(60px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 103, 126, 0.4)" },
          "50%":       { boxShadow: "0 0 0 10px rgba(0, 103, 126, 0)" },
        },
        spin: {
          from: { transform: "rotate(0deg)" },
          to:   { transform: "rotate(360deg)" },
        },
      },

      animation: {
        "page-fade":     "pageFade 0.4s ease",
        "slide-in-right":"slideInRight 0.35s ease forwards",
        "fade-up":       "fadeUp 0.55s ease both",
        shimmer:         "shimmer 1.5s infinite",
        "pulse-glow":    "pulseGlow 2s ease-in-out infinite",
        spin:            "spin 0.8s linear infinite",
      },

      transitionTimingFunction: {
        brand: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      transitionDuration: {
        fast:   "150ms",
        normal: "250ms",
        slow:   "400ms",
      },
    },
  },
  plugins: [],
};