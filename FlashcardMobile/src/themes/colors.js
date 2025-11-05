/**
 * Color palette and theme definitions for the Flashcard App
 * Provides consistent colors across all components and screens
 */

// Simplified colors object for easier usage
export const colors = {
  // Primary colors
  primary: "#2E7D5A", // Deep green - main brand color
  primaryLight: "#4CAF7A", // Light green - hover/active states
  primaryDark: "#1E5A3F", // Dark green - pressed states
  primarySurface: "#E8F5F0", // Very light green - backgrounds

  // Secondary colors
  secondary: "#FF6B6B", // Coral red - accent color
  secondaryLight: "#FF8E8E", // Light coral - hover states
  secondaryDark: "#E55555", // Dark coral - pressed states
  secondarySurface: "#FFF0F0", // Light coral background

  // Semantic colors
  success: "#10B981", // Green - success states
  error: "#EF4444", // Red - error states
  warning: "#F59E0B", // Orange - warning states
  info: "#3B82F6", // Blue - info states

  // Neutral colors
  white: "#FFFFFF",
  black: "#111827",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray300: "#D1D5DB",
  gray400: "#9CA3AF",
  gray500: "#6B7280",
  gray600: "#4B5563",
  gray700: "#374151",
  gray800: "#1F2937",
  gray900: "#111827",

  // Background colors
  background: {
    primary: "#FFFFFF", // Main background
    secondary: "#F9FAFB", // Secondary background
    tertiary: "#F3F4F6", // Tertiary background
    card: "#FFFFFF", // Card background
    overlay: "rgba(0, 0, 0, 0.5)", // Modal overlay
  },

  // Text colors
  text: {
    primary: "#111827", // Primary text
    secondary: "#6B7280", // Secondary text
    tertiary: "#9CA3AF", // Tertiary text
    inverse: "#FFFFFF", // Text on dark backgrounds
    link: "#2E7D5A", // Link text
    disabled: "#D1D5DB", // Disabled text
  },

  // Border colors
  border: {
    primary: "#E5E7EB", // Primary borders
    secondary: "#F3F4F6", // Secondary borders
    focus: "#2E7D5A", // Focus borders
  },

  // Shadow colors
  shadow: {
    light: "rgba(0, 0, 0, 0.05)",
    medium: "rgba(0, 0, 0, 0.1)",
    dark: "rgba(0, 0, 0, 0.15)",
  },
};

// Legacy export for backward compatibility
export const Colors = {
  primary: { main: colors.primary },
  background: colors.background,
  text: colors.text,
  border: colors.border,
  shadow: colors.shadow,
  neutral: {
    white: colors.white,
    gray200: colors.gray200,
    gray300: colors.gray300,
    gray50: colors.gray50,
  },
};

export default colors;
