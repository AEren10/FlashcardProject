/**
 * FavoritesScreen Component
 * Placeholder screen for favorites functionality
 */

import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../contexts/AuthContext";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/typography";
import { spacing } from "../../themes/spacing";

const FavoritesScreen = () => {
  const navigation = useNavigation();
  const { isGuestUser, signOut } = useAuth();

  const handleNavigateToAuth = (screen = "Register") => {
    // Misafir kullanıcıdan çıkış yap
    // AuthContext otomatik olarak Auth stack'e yönlendirecek
    signOut();
  };

  useEffect(() => {
    if (isGuestUser()) {
      Alert.alert(
        "Kayıt Gerekli",
        "Favoriler özelliğini kullanmak için lütfen kayıt olun.",
        [
          {
            text: "İptal",
            style: "cancel",
          },
          {
            text: "Kayıt Ol",
            onPress: () => handleNavigateToAuth("Register"),
          },
        ]
      );
    }
  }, [isGuestUser]);

  if (isGuestUser()) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.icon}>🔒</Text>
          <Text style={styles.title}>Favoriler</Text>
          <Text style={styles.subtitle}>
            Bu özelliği kullanmak için lütfen kayıt olun
          </Text>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => handleNavigateToAuth("Register")}
          >
            <Text style={styles.registerButtonText}>Kayıt Ol</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Favorites</Text>
        <Text style={styles.subtitle}>Coming Soon!</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  icon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
  registerButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minWidth: 200,
    alignItems: "center",
  },
  registerButtonText: {
    color: colors.white,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
});

export default FavoritesScreen;
