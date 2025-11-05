/**
 * Forgot Password Screen
 * Handles password reset requests
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../../contexts/AuthContext";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/typography";
import { spacing } from "../../themes/spacing";

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  
  const { resetPassword } = useAuth();

  /**
   * Handle password reset
   */
  const handleResetPassword = async () => {
    // Validation
    if (!email.trim()) {
      Alert.alert("Hata", "Lütfen email adresinizi girin");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Hata", "Lütfen geçerli bir email adresi girin");
      return;
    }

    try {
      setLoading(true);
      
      const result = await resetPassword(email.trim().toLowerCase());
      
      if (result.success) {
        setEmailSent(true);
        Alert.alert(
          "Email Gönderildi",
          "Şifre sıfırlama bağlantısı email adresinize gönderildi. Lütfen email kutunuzu kontrol edin.",
          [
            {
              text: "Tamam",
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert("Hata", result.error || "Email gönderilirken bir hata oluştu");
      }
    } catch (error) {
      Alert.alert("Hata", "Beklenmeyen bir hata oluştu");
      console.error("Reset password error:", error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Navigate back to login
   */
  const handleBackToLogin = () => {
    navigation.goBack();
  };

  /**
   * Validate email format
   */
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Şifremi Unuttum</Text>
            <Text style={styles.subtitle}>
              Email adresinizi girin, size şifre sıfırlama bağlantısı gönderelim
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="ornek@email.com"
                placeholderTextColor={colors.text.secondary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading && !emailSent}
              />
            </View>

            {/* Reset Button */}
            <TouchableOpacity
              style={[
                styles.resetButton,
                (loading || emailSent) && styles.resetButtonDisabled
              ]}
              onPress={handleResetPassword}
              disabled={loading || emailSent}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Text style={styles.resetButtonText}>
                  {emailSent ? "Email Gönderildi" : "Şifre Sıfırlama Bağlantısı Gönder"}
                </Text>
              )}
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackToLogin}
              disabled={loading}
            >
              <Text style={styles.backButtonText}>Giriş Ekranına Dön</Text>
            </TouchableOpacity>
          </View>

          {/* Info */}
          {emailSent && (
            <View style={styles.infoContainer}>
              <Text style={styles.infoText}>
                Email gönderildi! Spam klasörünüzü de kontrol etmeyi unutmayın.
              </Text>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xl,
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
    lineHeight: 22,
  },
  form: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border.primary,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.sizes.md,
    color: colors.text.primary,
    backgroundColor: colors.background.secondary,
  },
  resetButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  resetButtonDisabled: {
    backgroundColor: colors.text.secondary,
  },
  resetButtonText: {
    color: colors.white,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    textAlign: "center",
  },
  backButton: {
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  backButtonText: {
    fontSize: typography.sizes.sm,
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
  infoContainer: {
    backgroundColor: colors.success + "20",
    borderRadius: 8,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  infoText: {
    fontSize: typography.sizes.sm,
    color: colors.success,
    textAlign: "center",
    lineHeight: 20,
  },
});

export default ForgotPasswordScreen;
