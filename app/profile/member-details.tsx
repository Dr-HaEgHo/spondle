import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { familyMembers, partnerPrompts, userProfiles } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { NotificationModal } from "@/components/ui/NotificationModal";
import MemberDetailCard from "@/components/profile/MemberDetailCard";
import UploadAvatar from "@/components/profile/UploadAvatar";
import { getFamily } from "@/constants/profileService";
import EmptyState from "@/components/ui/EmptyState";

const MemberDetails = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);

  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");
  const [members, setMembers] = useState<any[] | null>(null);
  const [open, setOpen] = useState(false);
  const [ loading, setLoading ] = useState<boolean>(false);

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  const fetchFamilyMembers = async () => {
    setLoading(true);
    try{
      const res = await getFamily();
      console.log("FAMILY MEMBERS SUCCESS::::::", res.users )
      if(res) setMembers(res.users)
      setLoading(false);
    }catch(err: any){
      console.log("FAMILY MEMBERS ERROR::::::", err )
      setLoading(false);
    }
  }

  useEffect(() => {
    if (member === "other") {
      setOpen(true);
    }
  }, [member]);
  
  useEffect(() => {
    fetchFamilyMembers()
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          
          headerTitleAlign: "left",
        }}
      />

      <View
        style={styles.safeContainer}
      >
        { loading && <ActivityIndicator/> }

        {members === null ? <EmptyState/> : <FlatList showsVerticalScrollIndicator={false}
          data={members}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <MemberDetailCard
              name={item.firstName + " " + item.lastName}
              email={item.email}
              role={item.role}
              avatar={{uri :item.photoUrl}}
              onRolePress={() => setOpen(true)}
              onOptionsPress={() =>
                console.log(`Options clicked for ${item.name}`)
              }
            />
          )}
        />}
      </View>

      {/* <NotificationModal
        title="Edit Members details"
        titleStyles={{
          textAlign: "left",
          width: "84%",
          // marginLeft: 24,
          padding: 0
        }}
        // subtitle="Enable Push Notification"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View style={{
          marginTop: -20,
          alignItems: "flex-start"
        }}>
          <UploadAvatar containerStyles={{
            paddingHorizontal: 0
          }}/>
          <Input
            label="Name"
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
          <Input
            label="Email Address"
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title="Save"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
            }}
            onPress={() => {
              // router.push("/(auth)/signup/interest-topic");
              setOpen(false);
            }}
          />
          <Button
            title="Cancel"
            variant="outline"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
            }}
            onPress={() => {
              setOpen(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal> */}
    </>
  );
};

export default MemberDetails;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: Colors["light"].background,
    paddingBottom: 80,
    gap: 4,

    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
  },
  names: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  seeAll: {
    color: "#6B7280",
    backgroundColor: "orange",
    width: 100,
    textAlign: "right",
  },
  item: {
    margin: 8,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  label: {
    marginTop: 8,
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "60%",
    padding: 10,
  },
});
