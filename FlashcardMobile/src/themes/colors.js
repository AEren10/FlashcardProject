/**
 * Color palette and theme definitions for the Flashcard App
 * Provides consistent colors across all components and screens
 */

export const Colors = {
  // Primary Brand Colors
  primary: {
    main: "#2E7D5A", // Deep green - main brand color
    light: "#4CAF7A", // Light green - hover/active states
    dark: "#1E5A3F", // Dark green - pressed states
    surface: "#E8F5F0", // Very light green - backgrounds
  },

  // Secondary Colors
  secondary: {
    main: "#FF6B6B", // Coral red - accent color
    light: "#FF8E8E", // Light coral - hover states
    dark: "#E55555", // Dark coral - pressed states
    surface: "#FFF0F0", // Light coral background
  },

  // Neutral Colors
  neutral: {
    white: "#FFFFFF",
    gray50: "#F9FAFB", // Lightest gray - card backgrounds
    gray100: "#F3F4F6", // Light gray - dividers
    gray200: "#E5E7EB", // Medium light gray - borders
    gray300: "#D1D5DB", // Medium gray - inactive elements
    gray400: "#9CA3AF", // Medium dark gray - placeholders
    gray500: "#6B7280", // Dark gray - secondary text
    gray600: "#4B5563", // Darker gray - body text
    gray700: "#374151", // Very dark gray - headings
    gray800: "#1F2937", // Almost black - primary text
    gray900: "#111827", // Black - high emphasis text
  },

  // Semantic Colors
  success: {
    main: "#10B981", // Green - success states
    light: "#34D399", // Light green - success backgrounds
    dark: "#059669", // Dark green - success pressed
    surface: "#ECFDF5", // Very light green - success cards
  },

  error: {
    main: "#EF4444", // Red - error states
    light: "#F87171", // Light red - error backgrounds
    dark: "#DC2626", // Dark red - error pressed
    surface: "#FEF2F2", // Very light red - error cards
  },

  warning: {
    main: "#F59E0B", // Orange - warning states
    light: "#FBBF24", // Light orange - warning backgrounds
    dark: "#D97706", // Dark orange - warning pressed
    surface: "#FFFBEB", // Very light orange - warning cards
  },

  info: {
    main: "#3B82F6", // Blue - info states
    light: "#60A5FA", // Light blue - info backgrounds
    dark: "#2563EB", // Dark blue - info pressed
    surface: "#EFF6FF", // Very light blue - info cards
  },

  // Background Colors
  background: {
    primary: "#FFFFFF", // Main background
    secondary: "#F9FAFB", // Secondary background
    tertiary: "#F3F4F6", // Tertiary background
    card: "#FFFFFF", // Card background
    overlay: "rgba(0, 0, 0, 0.5)", // Modal overlay
  },

  // Text Colors
  text: {
    primary: "#111827", // Primary text
    secondary: "#6B7280", // Secondary text
    tertiary: "#9CA3AF", // Tertiary text
    inverse: "#FFFFFF", // Text on dark backgrounds
    link: "#2E7D5A", // Link text
    disabled: "#D1D5DB", // Disabled text
  },

  // Border Colors
  border: {
    light: "#F3F4F6", // Light borders
    medium: "#E5E7EB", // Medium borders
    dark: "#D1D5DB", // Dark borders
    focus: "#2E7D5A", // Focus borders
  },

  // Shadow Colors
  shadow: {
    light: "rgba(0, 0, 0, 0.05)",
    medium: "rgba(0, 0, 0, 0.1)",
    dark: "rgba(0, 0, 0, 0.15)",
  },
};

// Theme variants
export const LightTheme = {
  colors: Colors,
  isDark: false,
};

export const DarkTheme = {
  colors: {
    ...Colors,
    // Override colors for dark theme
    background: {
      primary: "#111827",
      secondary: "#1F2937",
      tertiary: "#374151",
      card: "#1F2937",
      overlay: "rgba(0, 0, 0, 0.7)",
    },
    text: {
      primary: "#F9FAFB",
      secondary: "#D1D5DB",
      tertiary: "#9CA3AF",
      inverse: "#111827",
      link: "#4CAF7A",
      disabled: "#6B7280",
    },
    border: {
      light: "#374151",
      medium: "#4B5563",
      dark: "#6B7280",
      focus: "#4CAF7A",
    },
  },
  isDark: true,
};

export default Colors;
