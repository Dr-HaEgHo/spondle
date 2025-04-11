import { useColorScheme } from "@/hooks/useColorScheme.web";
import { StyleSheet } from "react-native";

export const i = StyleSheet.create({
  safeContainer:{
    backgroundColor: "white",
    display: "flex",
    flex: 1,
  },
  container: {
    paddingTop: 30
  },
  content: {
    width: "100%",
    // backgroundColor: "#ff7200",
    marginTop: 28,
    paddingHorizontal: 24,
    flex: 1,
  },
  gradientText: {
    fontFamily: "Inter",
    fontSize: 38,
    fontWeight: "bold",
    lineHeight: 44,
  },
  gradientPara: {
    fontFamily: "Inter",
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 18,
  },

});