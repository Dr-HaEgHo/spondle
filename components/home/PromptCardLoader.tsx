import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import { LinearGradient } from "expo-linear-gradient";

type PromptCardLoaderProps = {
  containerStyle?: ViewStyle;
};

export const PromptCardLoader: React.FC<PromptCardLoaderProps> = ({ containerStyle }) => {
  return (
    <View style={[styles.card, containerStyle]}>
      <ShimmerBox style={styles.tagShimmer} />
      <ShimmerBox style={styles.questionShimmer} />
      {/* <ShimmerBox style={styles.imageShimmer} /> */}
    </View>
  );
};

const ShimmerBox = ({ style }: { style: ViewStyle }) => {
  return (
    <ShimmerPlaceHolder
      style={[style, { borderRadius: 8 }]}
      shimmerColors={["#eeeeee", "#dddddd", "#eeeeee"]}
      LinearGradient={LinearGradient}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 11,
    paddingTop: 7,
    paddingBottom: 23,
    borderRadius: 20,
    width: "100%",
    alignSelf: "center",
    backgroundColor: "#f0f0f0",
    overflow: "hidden",
    position: "relative",
  },
  tagShimmer: {
    width: 100,
    height: 20,
    marginBottom: 14,
  },
  questionShimmer: {
    width: "55%",
    height: 30,
    marginBottom: 20,
  },
  imageShimmer: {
    position: "absolute",
    bottom: -20,
    right: -10,
    width: 97,
    height: 99,
  },
});
