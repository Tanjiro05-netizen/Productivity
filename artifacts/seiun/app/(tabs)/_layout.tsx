import { Tabs } from "expo-router";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import { TabIcon3D } from "@/components/TabIcon3D";

function GlassTabBackground() {
  if (Platform.OS === "web") {
    return (
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: "rgba(20, 20, 24, 0.55)",
            // @ts-ignore web only
            backdropFilter: "blur(24px) saturate(160%)",
            // @ts-ignore web only
            WebkitBackdropFilter: "blur(24px) saturate(160%)",
            borderTopWidth: 1,
            borderTopColor: "rgba(180, 200, 230, 0.18)",
          },
        ]}
      />
    );
  }
  return (
    <View style={StyleSheet.absoluteFill}>
      <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: "rgba(20, 20, 24, 0.45)",
            borderTopWidth: 1,
            borderTopColor: "rgba(180, 200, 230, 0.18)",
          },
        ]}
      />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#C8A96E",
        tabBarInactiveTintColor: "#8A8A9A",
        headerShown: false,
        tabBarBackground: () => <GlassTabBackground />,
        tabBarStyle: {
          backgroundColor: "transparent",
          borderTopWidth: 0,
          elevation: 0,
          position: "absolute",
          height: Platform.OS === "web" ? 84 : 80,
          paddingBottom: Platform.OS === "web" ? 34 : 20,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: "DMSans_500Medium",
          fontSize: 10,
          letterSpacing: 0.5,
        },
        sceneStyle: { backgroundColor: "#141418" },
        animation: "fade",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Now",
          tabBarIcon: ({ focused }) => <TabIcon3D name="now" active={focused} />,
        }}
      />
      <Tabs.Screen
        name="today"
        options={{
          title: "Today",
          tabBarIcon: ({ focused }) => <TabIcon3D name="today" active={focused} />,
        }}
      />
      <Tabs.Screen
        name="capture"
        options={{
          title: "Capture",
          tabBarIcon: ({ focused }) => <TabIcon3D name="capture" active={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon3D name="profile" active={focused} />,
        }}
      />
    </Tabs>
  );
}
