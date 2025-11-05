/**
 * Reusable component style patterns for the Flashcard App
 * Provides consistent styling for common UI components
 */

import { StyleSheet } from "react-native";
import Colors from "./colors";
import { Spacing } from "./spacing";
import { Typography } from "./typography";

export const ComponentStyles = {
  // Button Styles
  button: {
    primary: {
      backgroundColor: Colors.primary.main,
      paddingVertical: Spacing.padding.md,
      paddingHorizontal: Spacing.padding.lg,
      borderRadius: Spacing.borderRadius.button,
      alignItems: "center",
      justifyContent: "center",
      minHeight: Spacing.dimensions.buttonHeight.medium,
      ...Spacing.shadow.sm,
    },
    secondary: {
      backgroundColor: Colors.neutral.white,
      borderWidth: 1,
      borderColor: Colors.primary.main,
      paddingVertical: Spacing.padding.md,
      paddingHorizontal: Spacing.padding.lg,
      borderRadius: Spacing.borderRadius.button,
      alignItems: "center",
      justifyContent: "center",
      minHeight: Spacing.dimensions.buttonHeight.medium,
    },
    ghost: {
      backgroundColor: "transparent",
      paddingVertical: Spacing.padding.md,
      paddingHorizontal: Spacing.padding.lg,
      borderRadius: Spacing.borderRadius.button,
      alignItems: "center",
      justifyContent: "center",
      minHeight: Spacing.dimensions.buttonHeight.medium,
    },
    small: {
      paddingVertical: Spacing.padding.sm,
      paddingHorizontal: Spacing.padding.md,
      minHeight: Spacing.dimensions.buttonHeight.small,
    },
    large: {
      paddingVertical: Spacing.padding.lg,
      paddingHorizontal: Spacing.padding.xl,
      minHeight: Spacing.dimensions.buttonHeight.large,
    },
  },

  // Button Text Styles
  buttonText: {
    primary: {
      ...Typography.styles.button,
      color: Colors.text.inverse,
    },
    secondary: {
      ...Typography.styles.button,
      color: Colors.primary.main,
    },
    ghost: {
      ...Typography.styles.button,
      color: Colors.primary.main,
    },
    small: {
      ...Typography.styles.buttonSmall,
    },
    large: {
      ...Typography.styles.buttonLarge,
    },
  },

  // Card Styles
  card: {
    base: {
      backgroundColor: Colors.background.card,
      borderRadius: Spacing.borderRadius.card,
      padding: Spacing.padding.card,
      ...Spacing.shadow.sm,
    },
    elevated: {
      backgroundColor: Colors.background.card,
      borderRadius: Spacing.borderRadius.card,
      padding: Spacing.padding.card,
      ...Spacing.shadow.md,
    },
    flat: {
      backgroundColor: Colors.background.card,
      borderRadius: Spacing.borderRadius.card,
      padding: Spacing.padding.card,
      borderWidth: 1,
      borderColor: Colors.border.light,
    },
    flashcard: {
      backgroundColor: Colors.background.card,
      borderRadius: Spacing.borderRadius.lg,
      padding: Spacing.padding.xl,
      minHeight: Spacing.dimensions.flashcardMinHeight,
      width: Spacing.dimensions.flashcardWidth,
      alignItems: "center",
      justifyContent: "center",
      ...Spacing.shadow.md,
    },
  },

  // Input Styles
  input: {
    base: {
      backgroundColor: Colors.background.card,
      borderWidth: 1,
      borderColor: Colors.border.medium,
      borderRadius: Spacing.borderRadius.input,
      paddingHorizontal: Spacing.padding.base,
      paddingVertical: Spacing.padding.md,
      minHeight: Spacing.dimensions.inputHeight.medium,
      ...Typography.styles.body,
      color: Colors.text.primary,
    },
    focused: {
      borderColor: Colors.border.focus,
      borderWidth: 2,
    },
    error: {
      borderColor: Colors.error.main,
      borderWidth: 1,
    },
    disabled: {
      backgroundColor: Colors.neutral.gray50,
      color: Colors.text.disabled,
    },
  },

  // List Styles
  list: {
    container: {
      flex: 1,
      backgroundColor: Colors.background.primary,
    },
    item: {
      backgroundColor: Colors.background.card,
      paddingVertical: Spacing.padding.base,
      paddingHorizontal: Spacing.padding.base,
      marginVertical: Spacing.margin.xs,
      marginHorizontal: Spacing.margin.base,
      borderRadius: Spacing.borderRadius.base,
      ...Spacing.shadow.sm,
    },
    separator: {
      height: 1,
      backgroundColor: Colors.border.light,
      marginHorizontal: Spacing.margin.base,
    },
  },

  // Header Styles
  header: {
    container: {
      backgroundColor: Colors.background.card,
      paddingTop: Spacing.padding.lg,
      paddingBottom: Spacing.padding.base,
      paddingHorizontal: Spacing.padding.screen,
      borderBottomWidth: 1,
      borderBottomColor: Colors.border.light,
      ...Spacing.shadow.sm,
    },
    title: {
      ...Typography.styles.h2,
      color: Colors.text.primary,
      textAlign: "center",
    },
    backButton: {
      position: "absolute",
      left: Spacing.padding.screen,
      bottom: Spacing.padding.base,
      padding: Spacing.padding.sm,
    },
  },

  // Progress Styles
  progress: {
    container: {
      backgroundColor: Colors.neutral.gray200,
      height: 8,
      borderRadius: Spacing.borderRadius.full,
      overflow: "hidden",
    },
    bar: {
      backgroundColor: Colors.primary.main,
      height: "100%",
      borderRadius: Spacing.borderRadius.full,
    },
    text: {
      ...Typography.styles.progressText,
      color: Colors.text.secondary,
      textAlign: "center",
      marginTop: Spacing.margin.sm,
    },
  },

  // Badge Styles
  badge: {
    base: {
      backgroundColor: Colors.primary.surface,
      paddingVertical: Spacing.padding.xs,
      paddingHorizontal: Spacing.padding.sm,
      borderRadius: Spacing.borderRadius.full,
      alignSelf: "flex-start",
    },
    success: {
      backgroundColor: Colors.success.surface,
    },
    error: {
      backgroundColor: Colors.error.surface,
    },
    warning: {
      backgroundColor: Colors.warning.surface,
    },
    text: {
      ...Typography.styles.caption,
      color: Colors.text.primary,
      fontWeight: Typography.fontWeight.medium,
    },
  },

  // Modal Styles
  modal: {
    overlay: {
      flex: 1,
      backgroundColor: Colors.background.overlay,
      justifyContent: "center",
      alignItems: "center",
      padding: Spacing.padding.screen,
    },
    container: {
      backgroundColor: Colors.background.card,
      borderRadius: Spacing.borderRadius.lg,
      padding: Spacing.padding.xl,
      maxWidth: Spacing.layout.contentMaxWidth,
      width: "100%",
      ...Spacing.shadow.xl,
    },
    title: {
      ...Typography.styles.h3,
      color: Colors.text.primary,
      marginBottom: Spacing.margin.base,
      textAlign: "center",
    },
    content: {
      marginBottom: Spacing.margin.lg,
    },
    actions: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: Spacing.base,
    },
  },

  // Stats Styles
  stats: {
    container: {
      flexDirection: "row",
      justifyContent: "space-around",
      backgroundColor: Colors.background.card,
      padding: Spacing.padding.lg,
      borderRadius: Spacing.borderRadius.card,
      ...Spacing.shadow.sm,
    },
    item: {
      alignItems: "center",
    },
    number: {
      ...Typography.styles.statsNumber,
      color: Colors.text.primary,
    },
    label: {
      ...Typography.styles.statsLabel,
      color: Colors.text.secondary,
      marginTop: Spacing.margin.xs,
    },
  },

  // Empty State Styles
  emptyState: {
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: Spacing.padding.xl,
    },
    icon: {
      marginBottom: Spacing.margin.lg,
    },
    title: {
      ...Typography.styles.h3,
      color: Colors.text.primary,
      textAlign: "center",
      marginBottom: Spacing.margin.base,
    },
    description: {
      ...Typography.styles.body,
      color: Colors.text.secondary,
      textAlign: "center",
      marginBottom: Spacing.margin.xl,
    },
  },
};

// Create StyleSheet objects for better performance
export const createComponentStyles = () => {
  return {
    button: StyleSheet.create(ComponentStyles.button),
    buttonText: ComponentStyles.buttonText,
    card: StyleSheet.create(ComponentStyles.card),
    input: StyleSheet.create(ComponentStyles.input),
    list: StyleSheet.create(ComponentStyles.list),
    header: StyleSheet.create(ComponentStyles.header),
    progress: StyleSheet.create(ComponentStyles.progress),
    badge: StyleSheet.create(ComponentStyles.badge),
    modal: StyleSheet.create(ComponentStyles.modal),
    stats: StyleSheet.create(ComponentStyles.stats),
    emptyState: StyleSheet.create(ComponentStyles.emptyState),
  };
};

export default ComponentStyles;
