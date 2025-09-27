import { theme } from "../design_system.json";

/**
 * Crocknestclub Tailwind Config - Phase 2 Migration
 */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./store/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: theme.colors.primary,
        secondary: theme.colors.secondary,
        accent: theme.colors.accent,
        neutral: theme.colors.neutral,
        background: theme.colors.background,
      },
      fontFamily: {
        primary: theme.typography.fontFamily.primary,
        display: theme.typography.fontFamily.display,
      },
      borderRadius: {
        sm: theme.borderRadius.sm,
        md: theme.borderRadius.md,
        lg: theme.borderRadius.lg,
        xl: theme.borderRadius.xl,
        '2xl': theme.borderRadius["2xl"],
        full: theme.borderRadius.full,
      },
      boxShadow: {
        sm: theme.shadows.sm,
        md: theme.shadows.md,
        lg: theme.shadows.lg,
        xl: theme.shadows.xl,
        '2xl': theme.shadows["2xl"],
      },
      spacing: theme.spacing,
      fontSize: theme.typography.fontSize,
      fontWeight: theme.typography.fontWeight,
    },
    container: {
      center: true,
      padding: theme.layout.container.padding,
    },
    screens: theme.layout.breakpoints,
  },
  plugins: [],
};
// If you want to keep the 'touch' spacing, merge it into the main config above as needed.

export default config
