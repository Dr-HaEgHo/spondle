import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import LinkComponent from "@/components/profile/LinkComponent";
import { profileData } from "@/constants/data";
import { Colors } from "@/constants/Colors";
import { Button } from "@/components/ui/Button";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { Input } from "@/components/ui/Input";

const MyProfile = () => {
  const [open, setOpen] = useState(false);

  return (
    <SafeAreaView style={p.safeContainer}>
      <FlatList
        data={profileData}
        keyExtractor={(item, idx: any) => idx}
        renderItem={({ item }) => (
          <LinkComponent
            title={item ? item?.section : undefined}
            items={item ? item?.items : undefined}
            icon={item && item.icon ? item.icon : undefined}
          />
        )}
      />
    
      <NotificationModal
        title="Sync Calendar"
        subtitle="Will you like to sync parentCo with your google calendar?"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        titleStyles={{
          marginBottom: 20
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
          marginTop: 16
        }}
      >
     
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title="Sync"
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
      </NotificationModal>
    </SafeAreaView>
  );
};

export default MyProfile;

const p = StyleSheet.create({
  safeContainer: {
    backgroundColor: Colors["light"].background,
  },
});
