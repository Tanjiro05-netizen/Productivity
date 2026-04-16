import React from "react";
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { ARCADE_GAMES } from "@/lib/stubData";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import type { ArcadeGame } from "@/constants/types";

function GameCard({ game, isAvailable, cardWidth }: { game: ArcadeGame; isAvailable: boolean; cardWidth: number }) {
  return (
    <AnimatedPressable style={{ width: cardWidth }}>
    <View style={[styles.gameCard, !isAvailable && styles.unavailableCard]}>
      <View style={styles.gameIconContainer}>
        <Feather name={game.icon} size={22} color={isAvailable ? "#C8A96E" : "#8A8A9A"} />
      </View>
      <Text style={[styles.gameName, !isAvailable && styles.dimText]}>{game.name}</Text>
      <Text style={[styles.gameJapanese, !isAvailable && styles.dimText]}>{game.japaneseName}</Text>
      <Text style={[styles.gameDesc, !isAvailable && styles.dimText]} numberOfLines={2}>{game.description}</Text>
      <View style={styles.gameFooter}>
        <Text style={styles.gameTrains}>{game.trains}</Text>
        {game.maxNK > 0 ? (
          <Text style={styles.gameNK}>{game.minNK}-{game.maxNK} NK</Text>
        ) : (
          <Text style={styles.gameNK}>Milestones</Text>
        )}
      </View>
      {!isAvailable ? (
        <View style={styles.unavailableBadge}>
          <Text style={styles.unavailableText}>Not in current window</Text>
        </View>
      ) : null}
    </View>
    </AnimatedPressable>
  );
}

export default function ArcadeScreen() {
  const insets = useSafeAreaInsets();
  const { readiness, focusCredits } = useApp();
  const { width } = useWindowDimensions();
  const cardWidth = (width - 48 - 8) / 2;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <AnimatedPressable onPress={() => router.back()}>
          <View style={styles.backBtn}>
            <Feather name="arrow-left" size={20} color="#FFFFFF" />
          </View>
        </AnimatedPressable>
        <View>
          <Text style={styles.headerTitle}>ARCADE</Text>
          <Text style={styles.headerSub}>6 games for ADHD brains</Text>
        </View>
        <View style={styles.nkBadge}>
          <Text style={styles.nkValue}>{focusCredits.toLocaleString()} NK</Text>
        </View>
      </View>

      <View style={styles.windowBadge}>
        <Feather name="zap" size={12} color={readiness.state === "PEAK" ? "#C8A96E" : "#8FA687"} />
        <Text style={styles.windowText}>
          Current window: {readiness.state}
        </Text>
      </View>

      <View style={styles.spacer16} />

      <Text style={styles.sectionTitle}>Featured Today</Text>

      <View style={styles.featuredSection}>
        <GameCard
          game={ARCADE_GAMES[Math.floor(Date.now() / 86400000) % ARCADE_GAMES.length]}
          isAvailable={ARCADE_GAMES[Math.floor(Date.now() / 86400000) % ARCADE_GAMES.length].availableStates.includes(readiness.state)}
          cardWidth={width - 48}
        />
      </View>

      <View style={styles.spacer16} />

      <Text style={styles.sectionTitle}>All Games</Text>

      <View style={styles.gamesGrid}>
        {ARCADE_GAMES.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            isAvailable={game.availableStates.includes(readiness.state)}
            cardWidth={cardWidth}
          />
        ))}
      </View>

      <View style={styles.capNotice}>
        <Feather name="info" size={14} color="#8A8A9A" />
        <Text style={styles.capText}>
          Arcade time is capped at 30 minutes/day. After that, games remain playable but stop generating NK.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1C1C22",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#A89BBF",
    fontSize: 18,
    fontFamily: "DMSans_600SemiBold",
    letterSpacing: 3,
  },
  headerSub: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 2,
  },
  nkBadge: {
    backgroundColor: "rgba(200,169,110,0.1)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  nkValue: {
    color: "#C8A96E",
    fontSize: 12,
    fontFamily: "JetBrainsMono_300Light",
  },
  windowBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginHorizontal: 24,
    backgroundColor: "#1C1C22",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: "flex-start",
  },
  windowText: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
  },
  spacer16: { height: 16 },
  featuredSection: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  gamesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 24,
    gap: 8,
  },
  gameCard: {
    backgroundColor: "#1C1C22",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  unavailableCard: {
    opacity: 0.5,
  },
  gameIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(200,169,110,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  gameName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
  },
  gameJapanese: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "ShipporiMincho_700Bold",
    marginTop: 2,
  },
  gameDesc: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 6,
    lineHeight: 17,
  },
  gameFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  gameTrains: {
    color: "#7B9EA8",
    fontSize: 10,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 0.5,
  },
  gameNK: {
    color: "#C8A96E",
    fontSize: 10,
    fontFamily: "JetBrainsMono_300Light",
  },
  dimText: {
    opacity: 0.6,
  },
  unavailableBadge: {
    marginTop: 8,
  },
  unavailableText: {
    color: "#8A8A9A",
    fontSize: 10,
    fontFamily: "DMSans_400Regular",
    fontStyle: "italic",
  },
  capNotice: {
    flexDirection: "row",
    gap: 8,
    marginHorizontal: 24,
    marginTop: 24,
    padding: 14,
    backgroundColor: "#1C1C22",
    borderRadius: 10,
    alignItems: "flex-start",
  },
  capText: {
    flex: 1,
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    lineHeight: 17,
  },
});
