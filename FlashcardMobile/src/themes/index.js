/**
 * Theme system entry point for the Flashcard App
 * Exports all theme-related constants and utilities
 */

import Colors, { LightTheme, DarkTheme } from "./colors";
import Typography from "./typography";
import Spacing from "./spacing";
import ComponentStyles, { createComponentStyles } from "./components";

// Main theme object
export const Theme = {
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  components: ComponentStyles,
};

// Theme variants
export const Themes = {
  light: {
    ...LightTheme,
    typography: Typography,
    spacing: Spacing,
    components: ComponentStyles,
  },
  dark: {
    ...DarkTheme,
    typography: Typography,
    spacing: Spacing,
    components: ComponentStyles,
  },
};

// Utility functions
export const getTheme = (isDark = false) => {
  return isDark ? Themes.dark : Themes.light;
};

// Create optimized StyleSheet objects
export const createThemeStyles = (isDark = false) => {
  const theme = getTheme(isDark);
  return {
    ...theme,
    components: createComponentStyles(),
  };
};

// Individual exports for convenience
export { Colors, Typography, Spacing, ComponentStyles };
export { LightTheme, DarkTheme };
export { createComponentStyles };

// Default export
export default Theme;
