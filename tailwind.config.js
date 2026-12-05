/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      colors: {
        // Custom palette for Investor Sentiment Timeline
        "primary-dark": "var(--color-primary-dark)",
        "primary-panel": "var(--color-primary-panel)",
        "primary-accent": "var(--color-primary-accent)",
        "primary-text": "var(--color-primary-text)",

        // Light mode equivalents
        "light-bg": "var(--color-light-bg)",
        "light-panel": "var(--color-light-panel)",
        "light-accent": "var(--color-light-accent)",
        "light-text": "var(--color-light-text)",

        // Semantic colors for sentiment
        "sentiment-positive": "var(--color-sentiment-positive)",
        "sentiment-negative": "var(--color-sentiment-negative)",
        "sentiment-neutral": "var(--color-sentiment-neutral)",

        // Standard shadcn colors
        border: "rgb(from var(--color-border) r g b)",
        input: "rgb(from var(--color-input) r g b)",
        ring: "rgb(from var(--color-ring) r g b)",
        background: "rgb(from var(--color-background) r g b)",
        foreground: "rgb(from var(--color-foreground) r g b)",
        primary: {
          DEFAULT: "rgb(from var(--color-primary) r g b)",
          foreground: "rgb(from var(--color-primary-foreground) r g b)",
        },
        secondary: {
          DEFAULT: "rgb(from var(--color-secondary) r g b)",
          foreground: "rgb(from var(--color-secondary-foreground) r g b)",
        },
        destructive: {
          DEFAULT: "rgb(from var(--color-destructive) r g b)",
          foreground: "rgb(from var(--color-destructive-foreground) r g b)",
        },
        muted: {
          DEFAULT: "rgb(from var(--color-muted) r g b)",
          foreground: "rgb(from var(--color-muted-foreground) r g b)",
        },
        accent: {
          DEFAULT: "rgb(from var(--color-accent) r g b)",
          foreground: "rgb(from var(--color-accent-foreground) r g b)",
        },
        popover: {
          DEFAULT: "rgb(from var(--color-popover) r g b)",
          foreground: "rgb(from var(--color-popover-foreground) r g b)",
        },
        card: {
          DEFAULT: "rgb(from var(--color-card) r g b)",
          foreground: "rgb(from var(--color-card-foreground) r g b)",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
}
