import React from "react";
import { View, Text, StyleSheet, Dimensions, Modal } from "react-native";
import LottieView from "lottie-react-native";
import Loader from "./Loader";

const { width, height } = Dimensions.get("window");

type theme = {
  bgColor: string;
  color: string;
  tagBg: string;
  tagColor: string;
};

type FullScreenLoaderProps = {
  visible: boolean;
  title?: string;
  theme?: string;
};

const FullScreenLoader: React.FC<FullScreenLoaderProps> = ({
  visible,
  title = "Spondle is fetching your data...",
  theme = "#ff5400",
}) => {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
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
            source={require("@/assets/animations/loader.json")} // Adjust path
            autoPlay
            loop
            style={styles.lottie}
            colorFilters={[
              { keypath: "Layer 1.Group 1.Fill 1", color: theme },
              { keypath: "Layer 1.Group 2.Fill 1", color: theme },
              { keypath: "Layer 2.Group 1.Fill 1", color: theme },
              { keypath: "Layer 2.Group 2.Fill 1", color: theme },
            ]}
          />
        </View>
        <Text style={[styles.title, { color: theme }]}>{title}</Text>
      </View>
    </Modal>
  );
};

export default FullScreenLoader;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "white", // semi-transparent black
    justifyContent: "center",
    alignItems: "center",
  },
  lottie: {
    width: 66,
    height: 66,
    color: "red",
    padding: 0,
    // backgroundColor: "pink"
  },
  title: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
