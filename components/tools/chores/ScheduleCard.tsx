import { View, Text, StyleSheet, Image, ActivityIndicator, TouchableOpacity } from "react-native";
import { Colors } from "@/constants/Colors";
import { array } from "yup";
import { useEffect, useState } from "react";
import { getChores } from "@/constants/toolService";
import { router } from "expo-router";
import { useToolStore } from "@/store/tools";
import { formatDate, formatTime } from "@/constants/functions";

const image = require("@/assets/images/chores.png");
const emily = require("@/assets/images/emily.png");

interface CardProps {
  description?: string;
  array?: number;
  item: any;
  reload: boolean;
}

const ScheduleCard: React.FC<CardProps> = ({
  description,
  array = 2,
  item,
  reload
}) => {

  const { setChoreDetails } = useToolStore();

  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any[]>([]);

  const fetchChores = async () => {
    setLoading(true);
    try {
      const res = await getChores(item.id);
      if (res) {
        console.log("FETCH CHORES SCHEDULE SUCCESS ::::::", res);
        setData(res.data);
      }
      setLoading(false); 
    } catch (err: any) {
      console.log("FETCH CHORES SCHEDULE ERROR ::::::", err);
      setLoading(false);
    } 
  };

  const handlePressItem = (item: any) => {
    console.log("CHORE DETAILS ITEM TB PUSHED", item)
    setChoreDetails(item) 
    router.push('/create/chore-details');
  }

  useEffect(() => {
    fetchChores();
  }, []);

  useEffect(() => {
    if(reload === true){
      fetchChores();
    }
  }, [reload]);

  return (
    <View style={styles.container}>
      <Text style={styles.date}>{item.title}</Text>

      {/* DETAILS WRAPPER */}
      {loading ? (
        <ActivityIndicator />
      ) : item.chores.length ? (
        item.chores.map((item: any, idx: number) => (
          <TouchableOpacity onPress={() => handlePressItem(item)} key={idx} style={styles.detailWrapper}>
            {/* DETAILS */}
            <View style={styles.detail}>
              <Text style={styles.title}>{item.name}</Text>
              <View style={styles.timeWrapper}>
                <Text style={styles.time}>{formatDate(new Date(item.end))}</Text>
                <View style={styles.dot}></View>
                <Text style={styles.time}>{formatTime(new Date(item.end))}</Text>
              </View>
            </View>

            {/* IMAGE */}
            <View >
              <View style={styles.imgWrapper}>
                <Image source={emily} style={styles.img} />
              </View>
            </View>
          </TouchableOpacity>
        ))
      ) : (
        ""
      )}
    </View>
  );
};
export default ScheduleCard;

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
