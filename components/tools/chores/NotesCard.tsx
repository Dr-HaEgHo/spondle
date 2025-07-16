import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { array } from "yup";
import { useEffect, useState } from "react";
import { getNotes } from "@/constants/toolService";
import { formatDate, formatTime } from "@/constants/functions";
import { router } from "expo-router";
import { useToolStore } from "@/store/tools";
import { ThemedText } from "@/components/ThemedText";

const image = require("@/assets/images/chores.png");
const emily = require("@/assets/images/emily.png");

interface CardProps {
  description?: string;
  item: any;
  data: any;
  onPress?: () => void;
  title: string;
  reload: boolean;
}

const NotesCard: React.FC<CardProps> = ({
  description,
  data = [],
  // onPress,
  item,
  title,
  reload,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<any[] | null>(null);

  const { note, setNote } = useToolStore();
  // const

  const fetchNotes = async () => {
    // if (folderId === null) return;

    setLoading(true);
    try {
      const res = await getNotes(item.id);
      if (res) {
        console.log("DATA OF NOTES FOLDERS::::::", res.data.notes[0]);
        const sortedData = res.data.notes.sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setList(sortedData);
      }
      setLoading(false);
    } catch (err: any) {
      console.log("DATA OF NOTES FOLDERS ERROR::::::", err);
      setLoading(false);
    }
  };

  const selectNote = (item: any) => {
    // setFolderId(id);
    setNote(item);
    console.log("SET NOTE:::::", note);
    router.push("/create/write-note");
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    if (reload === true) {
      fetchNotes();
    }
  }, [reload]);

  return (
    <View style={styles.container}>
      <ThemedText style={styles.date}>April 2025</ThemedText>
      {loading && <ActivityIndicator />}

      {/* DETAILS WRAPPER */}
      {list === null ? (
        <></>
      ) : (
        list?.map((item: any, idx: number) => (
          <TouchableOpacity
            onPress={() => {
              selectNote(item);
            }}
            key={idx}
            style={styles.detailWrapper}
          >
            {/* DETAILS */}
            <View style={styles.detail}>
              <ThemedText style={styles.title}>{item.title}</ThemedText>
              <ThemedText style={styles.body}>
                {item.body === " " ? "No Note" : item.body}
              </ThemedText>
              <View style={styles.timeWrapper}>
                <ThemedText style={styles.time}>
                  {formatDate(new Date(item.createdAt))}
                </ThemedText>
                <View style={styles.dot}></View>
                <ThemedText style={styles.time}>
                  {formatTime(new Date(item.createdAt))}
                </ThemedText>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}
    </View>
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
    fontSize: 12,
    fontWeight: 500,
    color: Colors["light"].neutral600,
    lineHeight: 20,
  },
  timeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  body: {
    lineHeight: 20,
    fontSize: 10,
    color: Colors["light"].neutral400,
  },
  time: {
    lineHeight: 20,
    fontSize: 8,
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
