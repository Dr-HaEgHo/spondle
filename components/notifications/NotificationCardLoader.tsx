// components/NotificationNudgeCardShimmer.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import {LinearGradient} from "expo-linear-gradient";

const NotificationNudgeCardShimmer = () => {
  return (
    <View style={styles.container}>
      <ShimmerPlaceHolder
        style={styles.avatar}
        shimmerStyle={styles.avatar}
        LinearGradient={LinearGradient}
        // autoRun
      />
      <View style={styles.textContainer}>
        <ShimmerPlaceHolder
          style={styles.line}
          shimmerStyle={styles.line}
          LinearGradient={LinearGradient}
          // autoRun
        />
        <ShimmerPlaceHolder
          style={styles.subline}
          shimmerStyle={styles.subline}
          LinearGradient={LinearGradient}
          // autoRun
        />
      </View>
    </View>
  );
};

export default NotificationNudgeCardShimmer;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  line: {
    height: 14,
    borderRadius: 6,
    marginBottom: 8,
    width: "75%",
  },
  subline: {
    height: 12,
    borderRadius: 6,
    width: "55%",
  },
});
