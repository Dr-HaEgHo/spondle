import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Button } from "@/components/ui/Button";
import ScheduleCard from "@/components/tools/chores/ScheduleCard";
import EmptyChore from "@/components/tools/chores/EmptyChore";

const image = require("@/assets/icons/calendar-chore.png");

const ChoreSchedule: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [fontsLoaded] = useFonts({
    Roboto: require("@/assets/fonts/Roboto-Regular.ttf"), // 👈 path to your font file
    "Roboto-Bold": require("@/assets/fonts/Roboto-Bold.ttf"), // (optional) if you have bold version
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [chores, setChores] = useState<any[] | null>([...Array(2)]);

  if (!fontsLoaded) {
    return null; // or a loading spinner
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: "#EFE2FF", // change to your desired color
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
                router.back();
              }}
            >
              <Entypo
                name="chevron-left"
                size={20}
                color={Colors["light"].dashHead}
              />
              <View style={{ paddingLeft: 0 }}>
                <Text style={{ fontSize: 14, fontWeight: 600 }}>
                  Chores Schedule
                </Text>
              </View>
            </TouchableOpacity>
          ),
          // headerRight: () => (
          //   <TouchableOpacity
          //     style={{
          //       marginRight: 24,
          //       width: 30,
          //       height: 30,
          //       backgroundColor: Colors["light"].background,
          //       position: "relative",
          //       borderRadius: 5,
          //       alignItems: "center",
          //       justifyContent: "center",
          //     }}
          //     onPress={() => {
          //       setModalVisible(true);
          //     }}
          //   >
          //     <Feather
          //       name="share"
          //       size={24}
          //       color={
          //         promptDetails === null
          //           ? promptChat?.color
          //           : promptDetails.topic.colour
          //       }
          //     />
          //   </TouchableOpacity>
          // ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      {loading ? (
        <ActivityIndicator />
      ) : chores === null ? (
        <EmptyChore 
        actionLabel="Add new chore"
        onActionPress={() => {
          router.push('tools/chores/new-chore')
        }}
        />
      ) : (
        <View style={styles.container}>
          {/* Header */}
          <View style={[styles.header]}>
            <View style={styles.imageView}>
              <Image
                source={image}
                style={styles.image}
                // resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.contain}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View>
                <ThemedText style={styles.headerText}>
                  {" "}
                  Weekly chores schedule
                </ThemedText>
                <ThemedText style={styles.headerSubtext}>
                  You’ll see your weekly chores history here.
                </ThemedText>
              </View>
              <Button
                variant="outline"
                title="Create New"
                onPress={() => router.push('tools/chores/new-chore')}
                textStyle={{
                  fontSize: 10,
                  color: "#000",
                  fontWeight: 400,
                }}
                buttonStyle={{
                  paddingVertical: 10,
                  paddingHorizontal: 24,
                  backgroundColor: Colors["light"].borderCheck,
                  borderColor: Colors["light"].bgCheck,
                }}
              />
            </View>

            <View style={styles.container}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={chores}
                numColumns={1}
                style={{
                  paddingVertical: 24,
                  // backgroundColor:"orange",
                  flex: 1,
                  marginBottom: 10,
                }}
                scrollEnabled={true}
                keyExtractor={(_, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }) => <ScheduleCard />}
              />
            </View>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    // flexGrow: 1,
    flex: 1,
    backgroundColor: Colors["light"].background,
  },
  contain: {
    paddingHorizontal: 24,
    flex: 1,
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
    fontSize: 10,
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
});

export default ChoreSchedule;
