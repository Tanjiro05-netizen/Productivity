import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = () => {
    if (!email || !password) {
      setError("We didn't recognize that combination.");
      return;
    }
    router.replace("/onboarding/connect");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.ambientGlow} />

      <View style={styles.topZone}>
        <Text style={styles.ambientKanji}>星雲</Text>
      </View>

      <View style={styles.brandSection}>
        <Text style={styles.wordmark}>SEIUN</Text>
        <Text style={styles.tagline}>Your brain has a schedule.</Text>
      </View>

      <View style={styles.spacer48} />

      <View style={styles.formSection}>
        <Text style={styles.welcomeTitle}>Welcome back.</Text>
        <Text style={styles.welcomeSub}>Pick up where your brain left off.</Text>

        <View style={styles.spacer32} />

        <Text style={styles.fieldLabel}>Email</Text>
        <TextInput
          style={[styles.input, email.length > 0 && styles.inputFocused]}
          placeholder="you@domain.com"
          placeholderTextColor="rgba(138, 138, 154, 0.5)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <View style={styles.spacer24} />

        <Text style={styles.fieldLabel}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, styles.passwordInput, password.length > 0 && styles.inputFocused]}
            placeholder="••••••••"
            placeholderTextColor="rgba(138, 138, 154, 0.5)"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <Pressable style={styles.eyeButton} onPress={() => setShowPassword(!showPassword)}>
            <Feather name={showPassword ? "eye" : "eye-off"} size={18} color="#8A8A9A" />
          </Pressable>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable style={styles.forgotLink} onPress={() => {}}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>

        <View style={styles.spacer32} />

        <Pressable
          testID="sign-in-button"
          role="button"
          style={({ pressed }) => [styles.signInButton, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
          onPress={handleSignIn}
        >
          <Text style={styles.signInText}>Sign In</Text>
        </Pressable>

        <View style={styles.spacer24} />

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.spacer24} />

        <Pressable
          testID="google-sign-in"
          role="button"
          style={({ pressed }) => [styles.socialButton, pressed && { opacity: 0.85 }]}
          onPress={() => router.replace("/onboarding/connect")}
        >
          <Feather name="smartphone" size={18} color="#FFFFFF" style={{ marginRight: 10 }} />
          <Text style={styles.socialText}>Sign in with Google</Text>
        </Pressable>

        <View style={styles.spacer12} />

        <Pressable
          testID="apple-sign-in"
          role="button"
          style={({ pressed }) => [styles.socialButton, pressed && { opacity: 0.85 }]}
          onPress={() => router.replace("/onboarding/connect")}
        >
          <Feather name="command" size={18} color="#FFFFFF" style={{ marginRight: 10 }} />
          <Text style={styles.socialText}>Sign in with Apple</Text>
        </Pressable>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.signupText}>
          New to SEIUN?{" "}
          <Text style={styles.signupLink} onPress={() => router.replace("/onboarding/connect")}>
            Begin.
          </Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
    paddingHorizontal: 24,
  },
  ambientGlow: {
    position: "absolute",
    top: "20%",
    left: "30%",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(200, 169, 110, 0.04)",
  },
  topZone: {
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  ambientKanji: {
    fontSize: 64,
    color: "rgba(200, 169, 110, 0.13)",
    fontFamily: "ShipporiMincho_700Bold",
  },
  brandSection: {
    alignItems: "center",
  },
  wordmark: {
    fontSize: 36,
    color: "#FFFFFF",
    fontFamily: "ShipporiMincho_700Bold",
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 14,
    color: "#8A8A9A",
    fontFamily: "DMSans_400Regular",
    marginTop: 8,
  },
  spacer48: { height: 48 },
  spacer32: { height: 32 },
  spacer24: { height: 24 },
  spacer12: { height: 12 },
  formSection: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 22,
    color: "#FFFFFF",
    fontFamily: "DMSans_600SemiBold",
  },
  welcomeSub: {
    fontSize: 14,
    color: "#8A8A9A",
    fontFamily: "DMSans_400Regular",
    marginTop: 6,
  },
  fieldLabel: {
    fontSize: 13,
    color: "#8A8A9A",
    fontFamily: "DMSans_400Regular",
    marginBottom: 6,
  },
  input: {
    height: 52,
    backgroundColor: "#1C1C22",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "DMSans_400Regular",
    paddingHorizontal: 16,
  },
  inputFocused: {
    borderColor: "rgba(200, 169, 110, 0.6)",
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeButton: {
    position: "absolute",
    right: 16,
    top: 16,
  },
  errorText: {
    color: "#C8A96E",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    marginTop: 8,
  },
  forgotLink: {
    alignSelf: "flex-end",
    marginTop: 8,
  },
  forgotText: {
    color: "#C8A96E",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
  },
  signInButton: {
    height: 52,
    backgroundColor: "#C8A96E",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    color: "#141418",
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  dividerText: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginHorizontal: 12,
  },
  socialButton: {
    height: 52,
    backgroundColor: "#1C1C22",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  socialText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
  },
  bottomSection: {
    paddingVertical: 24,
    alignItems: "center",
  },
  signupText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
  },
  signupLink: {
    color: "#C8A96E",
    fontFamily: "DMSans_600SemiBold",
  },
});
