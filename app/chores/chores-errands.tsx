import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { getFolders } from "@/constants/toolService";
import { useAuthStore } from "@/store/auth";

const image = require("@/assets/images/chores.png");

const ChoresErrands: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [ loading, setLoading ] = useState<boolean>(false)
  const { userProfile, setOpenPremium } = useAuthStore()


  const checkStatusAndRoute = (item: string) => {
    if(userProfile === null) return

    // if(userProfile.plan === "FREE"){
    //   setOpenPremium(true);
    //   // router.replace('/profile/premium');
    //   return
    // }
                    
    router.push(item);
  };
  

  useEffect(() => {
    // fetchFolders();
  }, []);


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
                <ThemedText style={{ fontSize: 14, fontWeight: 600, color: "black" }}>
                  Chore board
                </ThemedText>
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
          <View>
            <ThemedText style={styles.headerText}> Chore board</ThemedText>
            <ThemedText style={styles.headerSubtext}> Manage your home chores and errands</ThemedText>
          </View>

          <View style={styles.container}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={chores}
                numColumns={2}
                style={{
                  paddingTop: 24,
                  // flex:1
                }}

                columnWrapperStyle={{
                  justifyContent: "space-between", // or 'flex-start' with margins
                  gap: 12, // optional if supported (RN 0.71+)
                  marginBottom: 32,
                  flex: 1, // vertical gap
                  
                  // backgroundColor: "pink"
                }}
                scrollEnabled={true}
                keyExtractor={(_, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }) => (
                  <ChoresCard {...item} onPress={() => {
                    checkStatusAndRoute(item.route)
                    // fetchFolders(item.type)
                  }} />
                )}
              />
            </View>
        </View>

        
      </View>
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
  header: {
    paddingHorizontal: 24,
    marginBottom: 33,
    backgroundColor: "#EFE2FF",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    height: 60,
  },
  headerText: {
    color: Colors['light'].neutral700,
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 12,
    marginBottom: 5,
    marginTop: 4,
  },
  headerSubtext: {
    color: Colors['light'].neutral700,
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
});

export default ChoresErrands;