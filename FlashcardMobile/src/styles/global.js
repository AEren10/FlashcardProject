/**
 * Global styles for the Flashcard App
 * Provides consistent styling across all components
 */

import { StyleSheet } from "react-native";
import { Colors } from "../themes/colors";
import { Typography } from "../themes/typography";
import { Spacing } from "../themes/spacing";

export const GlobalStyles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },

  safeContainer: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },

  // Card Styles
  card: {
    backgroundColor: Colors.background.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow.light,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  smallCard: {
    backgroundColor: Colors.background.card,
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    shadowColor: Colors.shadow.light,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },

  // Header Styles
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.background.primary,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text.primary,
  },

  // Button Styles
  primaryButton: {
    backgroundColor: Colors.primary.main,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonText: {
    color: Colors.text.inverse,
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryButton: {
    backgroundColor: Colors.background.secondary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.border.medium,
  },

  secondaryButtonText: {
    color: Colors.text.primary,
    fontSize: 16,
    fontWeight: "500",
  },

  // Input Styles
  searchInput: {
    backgroundColor: Colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.text.primary,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },

  // Text Styles
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text.primary,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text.primary,
    marginBottom: 6,
  },

  bodyText: {
    fontSize: 16,
    color: Colors.text.primary,
    lineHeight: 24,
  },

  caption: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
  },

  smallText: {
    fontSize: 12,
    color: Colors.text.tertiary,
    lineHeight: 16,
  },

  // Section Styles
  section: {
    marginBottom: 24,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.text.primary,
  },

  seeAllButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },

  seeAllText: {
    fontSize: 14,
    color: Colors.primary.main,
    fontWeight: "500",
  },

  // List Styles
  horizontalList: {
    paddingLeft: 16,
  },

  listItem: {
    marginRight: 12,
  },

  // Icon Styles
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
  },

  // Badge Styles
  badge: {
    backgroundColor: Colors.primary.main,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },

  badgeText: {
    color: Colors.text.inverse,
    fontSize: 12,
    fontWeight: "600",
  },

  // Rating Styles
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  ratingText: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginLeft: 4,
    fontWeight: "500",
  },

  // Avatar Styles
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.neutral.gray200,
  },

  avatarGroup: {
    flexDirection: "row",
    marginLeft: -8,
  },

  avatarItem: {
    marginLeft: -8,
    borderWidth: 2,
    borderColor: Colors.background.primary,
  },

  // Spacing Utilities
  mt8: { marginTop: 8 },
  mt12: { marginTop: 12 },
  mt16: { marginTop: 16 },
  mt20: { marginTop: 20 },
  mt24: { marginTop: 24 },

  mb8: { marginBottom: 8 },
  mb12: { marginBottom: 12 },
  mb16: { marginBottom: 16 },
  mb20: { marginBottom: 20 },
  mb24: { marginBottom: 24 },

  ml8: { marginLeft: 8 },
  ml12: { marginLeft: 12 },
  ml16: { marginLeft: 16 },

  mr8: { marginRight: 8 },
  mr12: { marginRight: 12 },
  mr16: { marginRight: 16 },

  // Flex Utilities
  row: { flexDirection: "row" },
  column: { flexDirection: "column" },
  center: { alignItems: "center", justifyContent: "center" },
  spaceBetween: { justifyContent: "space-between" },
  alignCenter: { alignItems: "center" },
  justifyCenter: { justifyContent: "center" },
  flex1: { flex: 1 },
});

export default GlobalStyles;
