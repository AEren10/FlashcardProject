/**
 * Register Screen
 * Handles user registration and account creation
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
  ScrollView,
} from "react-native";
import { useAuth } from "../../contexts/AuthContext";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/typography";
import { spacing } from "../../themes/spacing";

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  
  const { signUp } = useAuth();

  /**
   * Update form data
   */
  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  /**
   * Handle user registration
   */
  const handleRegister = async () => {
    // Validation
    const validation = validateForm();
    if (!validation.isValid) {
      Alert.alert("Hata", validation.message);
      return;
    }

    try {
      setLoading(true);
      
      const result = await signUp(
        formData.email.trim().toLowerCase(),
        formData.password,
        {
          first_name: formData.firstName.trim(),
          last_name: formData.lastName.trim(),
          full_name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
        }
      );
      
      if (result.success) {
        // Kayıt başarılı ve direkt giriş yapıldı
        // Navigation otomatik olarak AuthContext tarafından yapılacak
      } else {
        Alert.alert("Kayıt Hatası", result.error || "Kayıt olurken bir hata oluştu");
      }
    } catch (error) {
      Alert.alert("Hata", "Beklenmeyen bir hata oluştu");
      console.error("Register error:", error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Navigate to login screen
   */
  const handleGoToLogin = () => {
    navigation.navigate("Login");
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (!firstName.trim()) {
      return { isValid: false, message: "Lütfen adınızı girin" };
    }

    if (!lastName.trim()) {
      return { isValid: false, message: "Lütfen soyadınızı girin" };
    }

    if (!email.trim()) {
      return { isValid: false, message: "Lütfen email adresinizi girin" };
    }

    if (!isValidEmail(email)) {
      return { isValid: false, message: "Lütfen geçerli bir email adresi girin" };
    }

    if (!password) {
      return { isValid: false, message: "Lütfen şifrenizi girin" };
    }

    if (password.length < 6) {
      return { isValid: false, message: "Şifre en az 6 karakter olmalıdır" };
    }

    if (password !== confirmPassword) {
      return { isValid: false, message: "Şifreler eşleşmiyor" };
    }

    return { isValid: true };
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
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Hesap Oluştur</Text>
              <Text style={styles.subtitle}>
                Flashcard uygulamasına katılın
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Ad</Text>
                <TextInput
                  style={styles.input}
                  value={formData.firstName}
                  onChangeText={(value) => updateFormData("firstName", value)}
                  placeholder="Adınız"
                  placeholderTextColor={colors.text.secondary}
                  autoCapitalize="words"
                  editable={!loading}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Soyad</Text>
                <TextInput
                  style={styles.input}
                  value={formData.lastName}
                  onChangeText={(value) => updateFormData("lastName", value)}
                  placeholder="Soyadınız"
                  placeholderTextColor={colors.text.secondary}
                  autoCapitalize="words"
                  editable={!loading}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={formData.email}
                  onChangeText={(value) => updateFormData("email", value)}
                  placeholder="ornek@email.com"
                  placeholderTextColor={colors.text.secondary}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Şifre</Text>
                <TextInput
                  style={styles.input}
                  value={formData.password}
                  onChangeText={(value) => updateFormData("password", value)}
                  placeholder="En az 6 karakter"
                  placeholderTextColor={colors.text.secondary}
                  secureTextEntry
                  editable={!loading}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Şifre Tekrar</Text>
                <TextInput
                  style={styles.input}
                  value={formData.confirmPassword}
                  onChangeText={(value) => updateFormData("confirmPassword", value)}
                  placeholder="Şifrenizi tekrar girin"
                  placeholderTextColor={colors.text.secondary}
                  secureTextEntry
                  editable={!loading}
                />
              </View>

              {/* Register Button */}
              <TouchableOpacity
                style={[styles.registerButton, loading && styles.registerButtonDisabled]}
                onPress={handleRegister}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} size="small" />
                ) : (
                  <Text style={styles.registerButtonText}>Kayıt Ol</Text>
                )}
              </TouchableOpacity>

              {/* Login Link */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Zaten hesabınız var mı? </Text>
                <TouchableOpacity
                  onPress={handleGoToLogin}
                  disabled={loading}
                >
                  <Text style={styles.loginLink}>Giriş Yap</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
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
  },
  subtitle: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    textAlign: "center",
  },
  form: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: spacing.lg,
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
  registerButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    alignItems: "center",
    marginBottom: spacing.lg,
    marginTop: spacing.md,
  },
  registerButtonDisabled: {
    backgroundColor: colors.text.secondary,
  },
  registerButtonText: {
    color: colors.white,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
  },
  loginLink: {
    fontSize: typography.sizes.sm,
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
});

export default RegisterScreen;
