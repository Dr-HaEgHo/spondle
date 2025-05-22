import React from "react";
import { View, StyleSheet, Dimensions, ScrollView } from "react-native";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const Shimmer = ({ style }: { style: any }) => (
  <ShimmerPlaceholder
    shimmerColors={["#eeeeee", "#dddddd", "#eeeeee"]}
    LinearGradient={LinearGradient}
    style={style}
  />
);

const ChatScreenLoader = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollView}
      >
        {/* <Shimmer style={styles.prompt} /> */}
        {/* Simulate a few chat bubbles */}
        {[...Array(4)].map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.messageRow,
              {
                justifyContent: idx % 2 === 1 ? "flex-end" : "flex-start",
              },
            ]}
          >
            <Shimmer
              style={[
                styles.messageBubble,
                {
                  borderBottomRightRadius: idx % 2 === 1 ? 0 : 20,
                  borderBottomLeftRadius: idx % 2 === 1 ? 20 : 0,
                },
              ]}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    paddingTop: 10,
  },
  header: {
    padding: 30,
    marginBottom: 36,
  },
  headerText: {
    width: "60%",
    height: 26,
    borderRadius: 8,
    marginBottom: 10,
  },
  imageView: {
    position: "absolute",
    right: 0,
    bottom: -30,
    width: 147,
    height: 146,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  prompt: {
    width: "80%",
    height: 16,
    marginBottom: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
  messageRow: {
    flexDirection: "row",
    // alignItems: "flex-end",
    marginBottom: 30,
    // backgroundColor: "orange"
  },
  messageBubble: {
    width: "75%",
    height: 50,
    borderRadius: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 10,
  },
  nudgeButton: {
    marginHorizontal: 34,
    marginBottom: 8,
  },
  nudgeButtonText: {
    width: "100%",
    height: 40,
    borderRadius: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 34,
    marginHorizontal: 24,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    height: 45,
    borderRadius: 12,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 10,
  },
});

export default ChatScreenLoader;
