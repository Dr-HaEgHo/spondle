import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Colors } from "@/constants/Colors";
import { array } from "yup";

const image = require("@/assets/images/chores.png");
const emily = require("@/assets/images/emily.png");

interface CardProps {
  description?: string;
  array?: number;
  onPress: () => void;
}

const NotesCard: React.FC<CardProps> = ({ description, array = 2, onPress }) => {
  return (
    <TouchableOpacity onPress={() => onPress()} style={styles.container}>
      <Text style={styles.date}>April 2025</Text>

      {/* DETAILS WRAPPER */}
      {[...Array(array)].map((_, idx: number) => (
        <View key={idx} style={styles.detailWrapper}>
          {/* DETAILS */}
          <View style={styles.detail}>
            <Text style={styles.title}>Hello There</Text>
            <Text style={styles.time}>Finally stumbled on something i thing will really help us.</Text>
            <View style={styles.timeWrapper}>
              <Text style={styles.time}>10th April, 2025</Text>
              <View style={styles.dot}></View>
              <Text style={styles.time}>10:00 am</Text>
            </View>
          </View>
        </View>
      ))}
    </TouchableOpacity>
  );
};
export default NotesCard;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].tools100,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: 15,
    marginBottom: 20,
  },
  date: {
    color: Colors["light"].neutral500,
    fontWeight: 500,
    fontSize: 10,
  },
  detailWrapper: {
    backgroundColor: Colors["light"].background,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detail: {},
  title: {
    fontSize: 14,
    fontWeight: 500,
    color: Colors["light"].neutral600,
    lineHeight: 20,
  },
  timeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  time: {
    lineHeight: 20,
    fontSize: 10,
    color: Colors["light"].neutral400,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 3,
    backgroundColor: Colors["light"].neutral400,
  },
  imgWrapper: {
    width: 20,
    height: 20,
    borderRadius: 20,
    alignItems: "center",
    overflow: "hidden",
  },
  img: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
