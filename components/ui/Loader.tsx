import React, { FC } from "react";
import { View, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";

type props = {
  theme?: string;
};

const Loader: FC<props> = ({ theme = "#ff5400" }) => {
  return (
    <View
      style={{
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        // backgroundColor: "orange"
      }}
    >
      <View
        style={{
          width: 30,
          height: 30,
          overflow: "hidden",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <LottieView
          source={require("@/assets/animations/loader.json")} // adjust path as needed
          autoPlay
          loop
          style={{ width: 40, height: 40 }}
          colorFilters={[
            { keypath: "Layer 1.Group 1.Fill 1", color: theme },
            { keypath: "Layer 1.Group 2.Fill 1", color: theme },
            { keypath: "Layer 2.Group 1.Fill 1", color: theme },
            { keypath: "Layer 2.Group 2.Fill 1", color: theme },
          ]}
        />
      </View>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 99999999,
    backgroundColor: "white",
    width: "100%",
    height: "100%",
  },
});
