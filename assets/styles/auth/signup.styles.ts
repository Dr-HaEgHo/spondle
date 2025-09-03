import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  safeContainer: {
    display: "flex",
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: "orange"
    // paddingVertical: 18
  },
  container: {
    paddingBottom: 20,
  },
  headContent:{
    display :"flex",
    flexDirection: "column",
    gap: 8,
    marginBottom: 40,
  },
  headerText:{
    color: "black",
    fontSize: 20,
    fontWeight: 600,
    lineHeight: 22
  },
  subText:{
    color: Colors["light"].text,
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 16
  },
  cta:{
    textAlign: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
    gap: 2
  },
  question: {
    color: Colors['light'].textLight,
    fontSize: 12,
    textAlign : "center",
    fontWeight: 400
  },
  orLine: {
    marginTop: 74,
    marginBottom:20,
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 8
  },
  or: {
    color: Colors['light'].textLight,
    fontSize: 12,
    textAlign : "center",
    fontWeight: 500
  },
  ctaText: {
    color: Colors['light'].primary,
    fontSize: 12,
    textAlign : "center",
    fontWeight: 600
  },
  forgotPwd:{
    color: Colors['light'].textLight,
    fontSize: 14,
    textAlign : "left",
    fontWeight: 400
  },
  line: {
    borderTopWidth: 1,
    borderColor: Colors['light'].borderGrayLight,
    flex: 1
  }
})