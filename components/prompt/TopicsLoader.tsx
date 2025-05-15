// components/home/PromptSectionShimmer.tsx

import React, { useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export const TopicsLoader = () => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  const ShimmerOverlay = () => (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        {
          transform: [{ translateX }],
        },
      ]}
    >
      <LinearGradient
        colors={["transparent", "rgba(255,255,255,0.4)", "transparent"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.shimmer}
      />
    </Animated.View>
  );

  return (
    <View>
      {/* Header shimmer */}
      <View style={styles.headerRow}>
        <View style={styles.headerTextShimmer}>
          <ShimmerOverlay />
        </View>
        <View style={styles.seeAllShimmer}>
          <ShimmerOverlay />
        </View>
      </View>

      {/* Card shimmer row */}
      <View style={styles.cardRow}>
        {[1, 2].map((_, idx) => (
          <View key={idx} style={styles.cardShimmer}>
            <ShimmerOverlay />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shimmer: {
    width: "100%",
    height: "100%",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  headerTextShimmer: {
    width: "40%",
    height: 20,
    backgroundColor: "#e0e0e0",
    borderRadius: 6,
    overflow: "hidden",
  },
  seeAllShimmer: {
    width: 60,
    height: 16,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    overflow: "hidden",
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    gap: 4,
  },
  cardShimmer: {
    width: "48%",
    aspectRatio: 164 / 140,
    backgroundColor: "#e0e0e0",
    borderRadius: 12,
    overflow: "hidden",
  },
});
