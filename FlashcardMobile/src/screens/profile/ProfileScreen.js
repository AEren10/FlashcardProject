/**
 * ProfileScreen Component
 * User profile management and settings
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../contexts/AuthContext";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/typography";
import { spacing } from "../../themes/spacing";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const { user, signOut, getUserEmail, isGuestUser } = useAuth();

  const handleNavigateToAuth = (screen = "Register") => {
    // Misafir kullanıcıdan çıkış yap
    // AuthContext otomatik olarak Auth stack'e yönlendirecek
    signOut();
  };

  const handleLogout = () => {
    Alert.alert(
      "Çıkış Yap",
      "Hesabınızdan çıkış yapmak istediğinizden emin misiniz?",
      [
        {
          text: "İptal",
          style: "cancel",
        },
        {
          text: "Çıkış Yap",
          style: "destructive",
          onPress: performLogout,
        },
      ]
    );
  };

  /**
   * Perform logout operation
   */
  const performLogout = async () => {
    try {
      setLoading(true);
      const result = await signOut();

      if (!result.success) {
        Alert.alert("Hata", result.error || "Çıkış yapılırken bir hata oluştu");
      }
      // Success is handled by AuthContext and navigation will happen automatically
    } catch (error) {
      Alert.alert("Hata", "Beklenmeyen bir hata oluştu");
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get user display name
   */
  const getUserDisplayName = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }

    if (user?.user_metadata?.first_name && user?.user_metadata?.last_name) {
      return `${user.user_metadata.first_name} ${user.user_metadata.last_name}`;
    }

    if (user?.user_metadata?.first_name) {
      return user.user_metadata.first_name;
    }

    return getUserEmail() || "Kullanıcı";
  };

  /**
   * Get user initials for avatar
   */
  const getUserInitials = () => {
    const displayName = getUserDisplayName();
    const names = displayName.split(" ");

    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }

    return displayName.substring(0, 2).toUpperCase();
  };

  /**
   * Handle data import
   * Note: This function is commented out but kept for future use
   * To use it, uncomment the function and add your JSON data in the myData array
   */
  /* const handleImportData = async () => {
    const myData = [
      // JSON verinizi buraya ekleyin...
    ];

    if (myData.length === 0) {
      Alert.alert(
        "Bilgi",
        "Lütfen önce JSON verinizi ProfileScreen.js dosyasındaki handleImportData fonksiyonuna ekleyin!"
      );
      return;
    }

    Alert.alert(
      "Veri Aktarımı",
      `${myData.length} liste ve toplam ${myData.reduce(
        (sum, list) => sum + (list.words?.length || 0),
        0
      )} kelime aktarılacak. Devam etmek istiyor musunuz?`,
      [
        { text: "İptal", style: "cancel" },
        {
          text: "Evet, Aktar",
          onPress: async () => {
            try {
              setImportLoading(true);

              const result = await importListsAndWords(myData);

              if (result.success) {
                const totalWords = result.data.reduce(
                  (sum, item) => sum + item.words.length,
                  0
                );
                Alert.alert(
                  "✅ Başarılı!",
                  `${result.data.length} liste ve ${totalWords} kelime başarıyla eklendi!`
                );
              } else {
                Alert.alert(
                  "❌ Hata",
                  result.error || "Veri aktarımı sırasında bir hata oluştu"
                );
              }
            } catch (error) {
              Alert.alert("❌ Hata", error.message || "Beklenmeyen bir hata oluştu");
            } finally {
              setImportLoading(false);
            }
          },
        },
      ]
    );
  }; */

  // Misafir kullanıcılar için özel ekran
  if (isGuestUser()) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.guestScrollContent}
        >
          <View style={styles.guestContainer}>
            <Text style={styles.guestIcon}>👤</Text>
            <Text style={styles.guestTitle}>Profil</Text>
            <Text style={styles.guestSubtitle}>
              Bu özelliği kullanmak için lütfen kayıt olun
            </Text>
            <TouchableOpacity
              style={styles.guestRegisterButton}
              onPress={() => handleNavigateToAuth("Register")}
            >
              <Text style={styles.guestRegisterButtonText}>Kayıt Ol</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.guestLoginButton}
              onPress={() => handleNavigateToAuth("Login")}
            >
              <Text style={styles.guestLoginButtonText}>Giriş Yap</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getUserInitials()}</Text>
            </View>
          </View>

          <Text style={styles.userName}>{getUserDisplayName()}</Text>
          <Text style={styles.userEmail}>{getUserEmail()}</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {/* Data Import Button - Commented out for future use */}
          {/* <TouchableOpacity
            style={[styles.menuItem, importLoading && styles.menuItemDisabled]}
            onPress={handleImportData}
            disabled={importLoading}
          >
            <Text style={styles.menuItemText}>
              {importLoading
                ? "Veriler Aktarılıyor..."
                : "📥 Verileri İçe Aktar"}
            </Text>
            {importLoading ? (
              <ActivityIndicator color={colors.primary} size="small" />
            ) : (
              <Text style={styles.menuItemArrow}>›</Text>
            )}
          </TouchableOpacity> */}

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>Hesap Ayarları</Text>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>Bildirimler</Text>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>Gizlilik</Text>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>Yardım & Destek</Text>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>Hakkında</Text>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity
            style={[
              styles.logoutButton,
              loading && styles.logoutButtonDisabled,
            ]}
            onPress={handleLogout}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.error} size="small" />
            ) : (
              <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Flashcard App v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  guestScrollContent: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: spacing.xl,
  },
  header: {
    alignItems: "center",
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  avatarContainer: {
    marginBottom: spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.white,
  },
  userName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  userEmail: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
  },
  menuContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.secondary,
  },
  menuItemDisabled: {
    opacity: 0.5,
  },
  menuItemText: {
    fontSize: typography.sizes.md,
    color: colors.text.primary,
    fontWeight: typography.weights.medium,
  },
  menuItemArrow: {
    fontSize: typography.sizes.lg,
    color: colors.text.secondary,
    fontWeight: typography.weights.light,
  },
  logoutContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  logoutButton: {
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: 8,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  logoutButtonDisabled: {
    opacity: 0.6,
  },
  logoutButtonText: {
    color: colors.error,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  versionContainer: {
    alignItems: "center",
    paddingTop: spacing.lg,
  },
  versionText: {
    fontSize: typography.sizes.xs,
    color: colors.text.secondary,
  },
  guestContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  guestIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  guestTitle: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  guestSubtitle: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
  guestRegisterButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minWidth: 200,
    alignItems: "center",
    marginBottom: spacing.md,
  },
  guestRegisterButtonText: {
    color: colors.white,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  guestLoginButton: {
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.primary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minWidth: 200,
    alignItems: "center",
  },
  guestLoginButtonText: {
    color: colors.text.primary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
});

export default ProfileScreen;
