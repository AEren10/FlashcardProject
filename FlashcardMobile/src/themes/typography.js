/**
 * Typography system for the Flashcard App
 * Provides consistent text styles across all components and screens
 */

// Simplified export for easier usage  
export const typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 48,
  },
  weights: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
};

// Full Typography object for advanced usage
export const Typography = {
  // Font Families
  fontFamily: {
    regular: "System", // iOS: San Francisco, Android: Roboto
    medium: "System", // Medium weight
    bold: "System", // Bold weight
    mono: "Courier", // Monospace for code/special text
  },

  // Font Sizes
  fontSize: {
    xs: 12, // Extra small - captions, labels
    sm: 14, // Small - secondary text, descriptions
    base: 16, // Base - body text, default
    lg: 18, // Large - emphasized text
    xl: 20, // Extra large - section headers
    "2xl": 24, // 2X large - page titles
    "3xl": 30, // 3X large - main headings
    "4xl": 36, // 4X large - hero text
    "5xl": 48, // 5X large - display text
  },

  // Font Weights
  fontWeight: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },

  // Line Heights
  lineHeight: {
    tight: 1.2, // Tight - headings
    normal: 1.4, // Normal - body text
    relaxed: 1.6, // Relaxed - long form text
    loose: 1.8, // Loose - captions
  },

  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },

  // Text Styles - Predefined combinations
  styles: {
    // Headings
    h1: {
      fontSize: 30,
      fontWeight: "700",
      lineHeight: 1.2,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 24,
      fontWeight: "600",
      lineHeight: 1.3,
      letterSpacing: -0.25,
    },
    h3: {
      fontSize: 20,
      fontWeight: "600",
      lineHeight: 1.3,
      letterSpacing: 0,
    },
    h4: {
      fontSize: 18,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    h5: {
      fontSize: 16,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    h6: {
      fontSize: 14,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 0.5,
    },

    // Body Text
    bodyLarge: {
      fontSize: 18,
      fontWeight: "400",
      lineHeight: 1.6,
      letterSpacing: 0,
    },
    body: {
      fontSize: 16,
      fontWeight: "400",
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 1.4,
      letterSpacing: 0,
    },

    // Labels and Captions
    label: {
      fontSize: 14,
      fontWeight: "500",
      lineHeight: 1.2,
      letterSpacing: 0.5,
    },
    caption: {
      fontSize: 12,
      fontWeight: "400",
      lineHeight: 1.3,
      letterSpacing: 0.5,
    },
    overline: {
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 1.2,
      letterSpacing: 1,
      textTransform: "uppercase",
    },

    // Button Text
    button: {
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 1.2,
      letterSpacing: 0.5,
    },
    buttonSmall: {
      fontSize: 14,
      fontWeight: "500",
      lineHeight: 1.2,
      letterSpacing: 0.5,
    },
    buttonLarge: {
      fontSize: 18,
      fontWeight: "600",
      lineHeight: 1.2,
      letterSpacing: 0.25,
    },

    // Special Text
    flashcardFront: {
      fontSize: 24,
      fontWeight: "600",
      lineHeight: 1.3,
      letterSpacing: 0,
      textAlign: "center",
    },
    flashcardBack: {
      fontSize: 18,
      fontWeight: "400",
      lineHeight: 1.4,
      letterSpacing: 0,
      textAlign: "center",
    },
    wordTerm: {
      fontSize: 18,
      fontWeight: "500",
      lineHeight: 1.3,
      letterSpacing: 0,
    },
    wordMeaning: {
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    listTitle: {
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 1.3,
      letterSpacing: 0,
    },
    listDescription: {
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    progressText: {
      fontSize: 14,
      fontWeight: "500",
      lineHeight: 1.2,
      letterSpacing: 0.25,
    },
    statsNumber: {
      fontSize: 20,
      fontWeight: "700",
      lineHeight: 1.2,
      letterSpacing: -0.25,
    },
    statsLabel: {
      fontSize: 12,
      fontWeight: "400",
      lineHeight: 1.2,
      letterSpacing: 0.5,
    },
  },
};

export default typography;
