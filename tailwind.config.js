/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Obsidian Velvet Surfaces
        "surface-base": "var(--surface-base)",
        "surface-raised": "var(--surface-raised)",
        "surface": "var(--surface)",
        "surface-dim": "var(--surface-dim)",
        "surface-bright": "var(--surface-bright)",
        "surface-container-lowest": "var(--surface-container-lowest)",
        "surface-container-low": "var(--surface-container-low)",
        "surface-container": "var(--surface-container)",
        "surface-container-high": "var(--surface-container-high)",
        "surface-container-highest": "var(--surface-container-highest)",
        "surface-glass": "var(--surface-glass)",

        // Specular Hairline Borders & Ambient Glows
        "border-glass": "var(--border-glass)",
        "border-glass-hover": "var(--border-glass-hover)",
        "glow-cyan": "var(--glow-cyan)",
        "glow-violet": "var(--glow-sapphire)",

        // Crisp Editorial Typography Hierarchy
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "background": "var(--surface-base)",
        "on-surface": "var(--on-surface)",
        "on-surface-variant": "var(--on-surface-variant)",

        // Luxury Accents: Glacier Cyan + Sapphire Slate + Champagne Platinum
        "primary": "var(--accent-sapphire-light)",
        "on-primary": "var(--surface-base)",
        "primary-container": "var(--accent-sapphire)",
        "on-primary-container": "var(--text-primary)",
        "inverse-primary": "var(--accent-sapphire-deep)",
        "secondary": "var(--accent-cyan)",
        "secondary-container": "var(--accent-cyan-deep)",
        "tertiary": "var(--accent-champagne)",
        "tertiary-container": "var(--accent-champagne-deep)",
        "cyber-cyan": "var(--accent-cyan)",
        "cyber-indigo": "var(--accent-sapphire)",
        "cyber-purple": "var(--accent-champagne)",
        "champagne": "var(--accent-champagne)"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
        display: ["var(--font-display)"],
        technical: ["var(--font-mono)"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        full: "9999px"
      },
      spacing: {
        gutter: "1.5rem",
        "gutter-mobile": "1rem",
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2.5rem",
        "space-2xl": "4rem",
        "space-3xl": "6rem"
      },
      boxShadow: {
        "glow-cyan": "0 10px 30px -8px rgba(103, 212, 255, 0.24)",
        "glow-primary": "0 10px 30px -8px rgba(79, 125, 243, 0.28)",
        "luxury": "0 20px 50px -15px rgba(0, 0, 0, 0.72), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
        "glass": "0 12px 36px -8px rgba(0, 0, 0, 0.55)"
      }
    },
  },
  plugins: [],
}
