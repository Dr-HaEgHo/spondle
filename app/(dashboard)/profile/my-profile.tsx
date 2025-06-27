import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { useState } from "react";
import LinkComponent from "@/components/profile/LinkComponent";
import { Colors } from "@/constants/Colors";
import { Button } from "@/components/ui/Button";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { router } from "expo-router";
import { useAuthStore } from "@/store/auth";
import * as SecureStore from "expo-secure-store";

const user = require("@/assets/icons/user.png");
const family = require("@/assets/icons/family.png");
const basic = require("@/assets/icons/basic.png");
const premium = require("@/assets/icons/premium.png");
const invite = require("@/assets/icons/invite.png");
const details = require("@/assets/icons/details.png");
const notification = require("@/assets/icons/notification.png");
const phone = require("@/assets/icons/phone.png");
const feedback = require("@/assets/icons/feedback.png");
const right = require("@/assets/icons/right.png");
const logoutimg = require("@/assets/icons/logout.png");
const lock = require("@/assets/icons/lock.png");

const MyProfile = () => {
  const [open, setOpen] = useState(false);

  const { logout } = useAuthStore();

  const deleteData = async () => {
    await SecureStore.deleteItemAsync("parentco-token");
  };

  const profileData = [
    {
      section: "Account",
      items: [
        {
          title: "About you",
          icon: user,
          action: "/profile/about-you", 
        },
        {
          title: "About your household",
          icon: family,
          action: "/profile/about-family",
        },
      ],
    },
    {
      section: "Subscription",
      items: [
        {
          title: "Spondle Premium",
          icon: basic,
          action: "/profile/premium",
        },
        // {
        //   title: "SpondlePremium",
        //   icon: premium,
        //   action: "/profile/premium",
        // },
      ],
    },
    {
      section: "Members and roles",
      items: [
        {
          title: "Invite Member",
          icon: invite,
          action: "/profile/invite-family",
        },
        {
          title: "Members details",
          icon: details,
          action: "/profile/member-details",
        },
      ],
    },
    {
      section: "Notification",
      items: [
        {
          title: "Notification preference",
          icon: notification,
          action: "/profile/notification",
        },
      ],
    },
    {
      section: "Security",
      items: [
        {
          title: "Change Password",
          icon: lock,
          action: "/profile/change-password",
        },
      ],
    },
    {
      section: "Help and support",
      items: [
        {
          title: "Contact support",
          icon: phone,
          action: "/profile/support",
        },
        {
          title: "Feedback",
          icon: feedback,
          action: "/profile/feedback",
        },
      ],
    },
    {
      section: "Sync Calendar",
      icon: right,
      action: () => {},
    },
    {
      section: "Legal",
      // icon: 'note',
      action: () => {},
    },
    {
      section: "Logout",
      icon: logoutimg,
      action: () => {
        logout();
        deleteData();
        router.replace('/(auth)/signin/login')
      },
    },
  ];

  return (
    <SafeAreaView style={p.safeContainer}>
      <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}>
        {/* <FlatList showsVerticalScrollIndicator={false}
          data={profileData}
          keyExtractor={(item, idx: any) => idx}
          renderItem={({ item }) => (
            <LinkComponent
              title={item ? item?.section : undefined}
              items={item ? item?.items : undefined}
              icon={item && item.icon ? item.icon : undefined}
              onActionPress={() => item && item.action}
            />
          )}
        /> */}

        {
          profileData && profileData.map((item, idx: number) => (
            <LinkComponent
              key={idx}
              title={item ? item?.section : undefined}
              items={item ? item?.items : undefined}
              icon={item.icon}
              onActionPress={() => item.action ? item.action() : null}
            />
          ))
        }
      </ScrollView>
      

      <NotificationModal
        title="Sync Calendar"
        subtitle="Will you like to sync Spondlewith your google calendar?"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        titleStyles={{
          marginBottom: 20,
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
          marginTop: 16,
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
