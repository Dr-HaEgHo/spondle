import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Colors } from "@/constants/Colors";
import { FC, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { shopList } from "@/constants/data";
import { useToolStore } from "@/store/tools";
import { router } from "expo-router";

const image = require("@/assets/images/chores.png");
const emily = require("@/assets/images/emily.png");

interface CheckBoxProps {
  checked: boolean;
  setChecked: Function;
  name: string;
}

interface ShoppingCardProps {
  item: any;
  // setChecked: Function;
};

export const CheckBox: FC<CheckBoxProps> = ({ checked, setChecked, name }) => {
  const [isChecked, setIsChecked] = useState<boolean>(checked);
  const toggleCheck = () => {
    setIsChecked(!isChecked);
    setChecked(!isChecked);
  };
  return (
    <TouchableOpacity
      onPress={() => toggleCheck()}
      style={{
        flexDirection: "row",
        gap: 12,
      }}
    >
      <View
        style={{
          width: 15,
          height: 15,
          borderColor: Colors["light"].purple,
          borderWidth: 0.68, 
          borderRadius: 3.5,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!isChecked && (
          <AntDesign name="check" size={10} color={Colors["light"].purple} />
        )}
      </View>
      <Text
        style={{
          color: Colors["light"].neutral600,
          fontWeight: 400,
          fontSize: 12,
        }}
      >
        { name ?? 'Celery'}
      </Text>
    </TouchableOpacity>
  );
};

const ShoppingCard: React.FC<ShoppingCardProps> = ({
  item,
}) => {

  const [ checked, setChecked] = useState<boolean>(false);
  const {setShopList} = useToolStore();

  const handleOpenList = () => {
    setShopList(item)
    router.push('tools/chores/full-shopping-list');
    console.log("SHOP LIST::::::", item.subCategories.items)
  }

  return (
    <TouchableOpacity onPress={() => handleOpenList()} style={styles.container}>
      <Text style={styles.date}>{item.category}</Text>

      {/* DETAILS WRAPPER */}
      <View style={styles.detailWrapper}>
        {/* DETAILS */}
        <View style={styles.detail}>
          <Text style={styles.title}>{item.subCategories.title}</Text>
          <View style={styles.timeWrapper}>
            {/* CHECK ITEM ON THE LIST */}
            <View style={{gap: 18, pointerEvents: "none"}}>
              {
                item.subCategories.items.map((item: any, idx: number) => (
                  <CheckBox key={idx} setChecked={setChecked} checked={item.isDone}  name={item.name}/>
                ))
              }
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default ShoppingCard;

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
    fontSize: 18,
    marginLeft: 10,
  },
  detailWrapper: {
    backgroundColor: Colors["light"].background,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detail: {},
  title: {
    fontSize: 14,
    fontWeight: 400,
    color: Colors["light"].neutral600,
    lineHeight: 20,
    marginBottom: 15,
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
