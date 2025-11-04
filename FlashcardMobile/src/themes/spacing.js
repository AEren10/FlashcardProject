/**
 * Spacing and layout constants for the Flashcard App
 * Provides consistent spacing, dimensions, and layout values
 */

export const Spacing = {
  // Base spacing unit (4px)
  unit: 4,

  // Spacing scale (multiples of base unit)
  xs: 4, // 0.25rem - tiny gaps
  sm: 8, // 0.5rem - small gaps
  md: 12, // 0.75rem - medium gaps
  base: 16, // 1rem - default spacing
  lg: 20, // 1.25rem - large gaps
  xl: 24, // 1.5rem - extra large gaps
  "2xl": 32, // 2rem - section spacing
  "3xl": 48, // 3rem - page spacing
  "4xl": 64, // 4rem - hero spacing

  // Padding presets
  padding: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    "2xl": 32,
    screen: 16, // Default screen padding
    card: 16, // Default card padding
    button: 12, // Default button padding
  },

  // Margin presets
  margin: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    "2xl": 32,
    section: 24, // Between sections
    element: 12, // Between elements
  },

  // Border radius
  borderRadius: {
    none: 0,
    xs: 2,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    "2xl": 24,
    full: 9999, // Fully rounded
    card: 12, // Default card radius
    button: 8, // Default button radius
    input: 8, // Default input radius
  },

  // Component dimensions
  dimensions: {
    // Button heights
    buttonHeight: {
      small: 32,
      medium: 44,
      large: 52,
    },

    // Input heights
    inputHeight: {
      small: 36,
      medium: 44,
      large: 52,
    },

    // Icon sizes
    iconSize: {
      xs: 12,
      sm: 16,
      base: 20,
      md: 24,
      lg: 28,
      xl: 32,
      "2xl": 40,
      "3xl": 48,
    },

    // Avatar sizes
    avatarSize: {
      xs: 24,
      sm: 32,
      base: 40,
      md: 48,
      lg: 56,
      xl: 64,
      "2xl": 80,
    },

    // Card dimensions
    cardMinHeight: 120,
    cardMaxWidth: 400,

    // Flashcard dimensions
    flashcardWidth: 300,
    flashcardHeight: 200,
    flashcardMinHeight: 180,

    // Header heights
    headerHeight: 60,
    tabBarHeight: 60,

    // List item heights
    listItemHeight: {
      small: 48,
      medium: 60,
      large: 72,
    },

    // Touch targets (minimum 44px for accessibility)
    touchTarget: 44,
    minTouchTarget: 44,
  },

  // Layout constants
  layout: {
    // Screen margins
    screenMargin: 16,
    screenPadding: 16,

    // Content max width
    contentMaxWidth: 400,

    // Grid spacing
    gridGap: 16,
    gridColumns: 2,

    // List spacing
    listItemSpacing: 8,
    listSectionSpacing: 24,

    // Card spacing
    cardSpacing: 16,
    cardGrid: 12,

    // Form spacing
    formFieldSpacing: 16,
    formSectionSpacing: 24,
  },

  // Shadow depths
  shadow: {
    none: {
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    base: {
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.25,
      shadowRadius: 24,
      elevation: 12,
    },
  },

  // Animation durations
  animation: {
    fast: 150,
    normal: 250,
    slow: 350,
    flipCard: 300,
    slideIn: 250,
    fadeIn: 200,
  },

  // Z-index layers
  zIndex: {
    base: 0,
    dropdown: 10,
    sticky: 20,
    modal: 30,
    popover: 40,
    tooltip: 50,
    overlay: 100,
  },
};

export default Spacing;
