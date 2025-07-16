import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores, metricUnits, NotificationFrequencies } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Input } from "@/components/ui/Input";
import { MultipleDateInput } from "@/components/tools/chores/MultipleDateInput";
import { Button } from "@/components/ui/Button";
import { DropdownPush } from "@/components/tools/chores/DropDownPush";
import ToggleSwitch from "@/components/profile/ToggleSwitch";
import { addStock, getFolders, getStock } from "@/constants/toolService";
import { QuantityInput } from "@/components/tools/chores/QuantityInput";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { useToolStore } from "@/store/tools";
import { useGoBack } from "@/hooks/useGoBack";

const image = require("@/assets/images/chores.png");

const NewStock: React.FC = () => {
  const { goBack } = useGoBack();

  const [name, setName] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [reminder, setReminder] = useState<boolean>(false);
  const [freq, setFreq] = useState("");
  const [metric, setMetric] = useState("Liter");
  const [metricOpen, setMetricOpen] = useState<boolean>(false);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { setStock, setCount } = useToolStore();

  const handleChange = (text: string) => {
    // Remove any non-digit characters
    const numericText = text.replace(/[^0-9]/g, "");
    setQuantity(text === "" ? 0 : parseInt(numericText));
  };

  const fetchStock = async () => {
    try {
      const res = await getFolders("STOCKUP_LIST");
      if (res) {
        console.log("GET HOME STOCK FOLDERS SUCCESS::::::", res);
        // setFolderId()
        setStock(res.folders);
      }
    } catch (err: any) {
      console.log("GET HOMESTOCK FOLDERS ERROR::::::", err);
    }
  };

  const fetchStockCount = async () => {
    try {
      const res = await getStock();
      if (res) {
        console.log("GET HOME STOCK FOLDERS SUCCESS::::::", res);
        const stockArray = [
          { label: "Total Stock", point: "/stocks", count: res.total },
          { label: "Low Stock", point: "/stocks/low", count: res.lowStock },
          {
            label: "Out of Stock",
            point: "/stocks/out",
            count: res.outOfStock,
          },
        ];
        setCount(stockArray);
      }
    } catch (err: any) {
      console.log("GET HOMESTOCK FOLDERS ERROR::::::", err);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const data = {
      folderId: "",
      name: name,
      metric: metric,
      quantity: quantity,
      start: startDate as unknown as string,
      end: endDate as unknown as string,
      reminderMe: reminder,
      reminder: freq,
    };

    // console.log("HOME STOCK PAYLOAD::::::", data);
    try {
      const res = await addStock(data);
      if (res) {
        setName("");
        setQuantity(0);
        setReminder(true);
        setMetric("");
        fetchStock();
        fetchStockCount();
        console.log("HOME STOCK PAYLOAD SUCCESS::::::", data);
        router.back();
      }
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (name !== "" && quantity !== 0 && freq !== "") {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
  }, [name, quantity, freq]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors["light"].background, // change to your desired color
          },
          headerTitle: () => null,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
                flexDirection: "row",
                alignItems: "center",
                gap: 46,
              }}
              onPress={() => {
                goBack(1);
              }}
            >
              <Entypo
                name="chevron-left"
                size={20}
                color={Colors["light"].dashHead}
              />
              <View style={{ paddingLeft: 0 }}>
                <ThemedText
                  style={{ fontSize: 14, fontWeight: 600, color: "black" }}
                >
                  Home stock up list
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.container}>
          <View style={styles.contain}>
            <View style={styles.form}>
              <Input
                label="Item Name"
                value={name}
                onChangeText={setName}
                placeholder="Toilet Rolls"
                inputStyle={{
                  fontSize: 12,
                }}
                labelStyle={{
                  fontSize: 12,
                }}
              />
              <QuantityInput
                // people={['1', '2', ]}
                label="Quantity"
                placeholder="1, 2 ,35, 1000..."
                value={quantity.toString()}
                setValue={(value) => handleChange(value)}
                // onChangeText={handleChange}
                onAdd={() => {
                  setMetricOpen(true);
                }}
                metric={metric}
              />
              <MultipleDateInput
                label="How long will this product last"
                startlabel="From"
                endlabel="To"
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
              />
              <ToggleSwitch
                label="Reminder on low stock"
                containerStyle={{
                  padding: 0,
                  // paddingVertical: 0,
                  backgroundColor: Colors["light"].background,
                  borderBottomWidth: 0,
                }}
                textStyle={{
                  color: Colors["light"].neutral700,
                  fontSize: 12,
                  fontWeight: 600,
                }}
                trackColorOn={Colors["light"].purple}
                value={reminder}
                onChange={(value) => {
                  setReminder(value);
                }}
              />
              <DropdownPush
                label="Set Reminder"
                options={NotificationFrequencies}
                value={freq}
                onSelect={setFreq}
              />
            </View>
            <View style={styles.buttons}>
              <Button
                title={loading ? "Saving" : "Save"}
                fullWidth={false}
                variant="primary"
                onPress={() => handleSubmit()}
                disabled={!formButtonDisabled}
                buttonStyle={{
                  backgroundColor: Colors["light"].chorePurple,
                  width: "48%",
                }}
              />
              <Button
                title="Cancel"
                fullWidth={false}
                onPress={() => router.back()}
                variant="outline"
                textStyle={{
                  color: Colors["light"].chorePurple,
                }}
                buttonStyle={{
                  borderColor: Colors["light"].chorePurple,
                  width: "48%",
                }}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>

      <NotificationModal
        title="Add Metric"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={metricOpen}
        onClose={() => setMetricOpen(false)}
        onEnable={() => {
          // setOpen(false);
        }}
        setClose={setMetricOpen}
        actionStyles={{
          flexDirection: "row",
          paddingHorizontal: 18,
        }}
      >
        <ScrollView
          contentContainerStyle={{
            gap: 6,
            // alignItems: "center",
            // justifyContent: "space-between",
          }}
        >
          {metricUnits &&
            metricUnits.map((item, idx: number) => (
              <TouchableOpacity
                key={idx}
                onPress={() => {
                  setMetric(item.value);
                  setMetricOpen(false);
                }}
                style={{
                  padding: 8,
                  backgroundColor: Colors["light"].softGray,
                  alignItems: "center",
                  borderRadius: 8,
                }}
              >
                <ThemedText>{item.label}</ThemedText>
              </TouchableOpacity>
            ))}
        </ScrollView>
      </NotificationModal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].background,
  },
  contain: {
    paddingHorizontal: 24,
  },
  form: {
    paddingTop: 20,
    gap: 10,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 33,
    backgroundColor: "#EFE2FF",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    height: 60,
  },
  headerText: {
    color: Colors["light"].neutral700,
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 12,
    marginBottom: 5,
    marginTop: 4,
  },
  headerSubtext: {
    color: Colors["light"].neutral700,
    lineHeight: 12,
    fontSize: 12,
    fontWeight: 400,
  },
  imageView: {
    right: 0,
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: "#8959C6",
    overflow: "hidden",
    padding: 12,
    bottom: -24,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    // backgroundColor:"orange"
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});

export default NewStock;
