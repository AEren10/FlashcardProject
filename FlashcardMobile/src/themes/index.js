/**
 * Theme system entry point for the Flashcard App
 * Exports all theme-related constants and utilities
 */

import colors, { Colors } from "./colors";
import typography, { Typography } from "./typography";
import spacing, { Spacing } from "./spacing";
import ComponentStyles, { createComponentStyles } from "./components";

// Main theme object
export const Theme = {
  colors: colors,
  typography: typography,
  spacing: spacing,
  components: ComponentStyles,
};

// Individual exports for convenience
export { colors, Colors, typography, Typography, spacing, Spacing, ComponentStyles };
export { createComponentStyles };

// Default export
export default Theme;
