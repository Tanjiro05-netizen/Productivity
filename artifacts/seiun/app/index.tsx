import { useEffect } from "react";
import { router } from "expo-router";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useApp } from "@/context/AppContext";

export default function IndexRedirect() {
  const { preferences, isLoading } = useApp();

  useEffect(() => {
    if (isLoading) return;
    if (preferences.hasCompletedOnboarding) {
      router.replace("/(tabs)");
    } else {
      router.replace("/login");
    }
  }, [isLoading, preferences.hasCompletedOnboarding]);

  return (
    <View style={styles.container}>
      <ActivityIndicator color="#C8A96E" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
    alignItems: "center",
    justifyContent: "center",
  },
});
