import { Button } from "@/components/ui/Button";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useState } from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { premiumFeatures, partnerPrompts } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { SubscriptionOption } from "@/components/profile/SubscriptionOption";
import { ThemedText } from "@/components/ThemedText";
import { StackActions, useNavigation } from "@react-navigation/native";

const plans = [
  {
    id: 2,
    title: "Yearly",
    description: "Best Deal, save 20%",
    value: "YEARLY",
    price: "£100/yr",
  },
  {
    id: 1,
    title: "Monthly",
    description: "Pay and cancel anytime",
    value: "MONTHLY",
    price: "£10/mo",
  },
];

const Premium = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);
  const [idSelector, setSelector] = useState("");
  const [userPlan, setUserPlan] = useState<"MONTHLY" | "YEARLY">("YEARLY");
  const [member, setMember] = useState("");

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const navigation = useNavigation();

  const handleGoBackTwice = () => {
    navigation.dispatch(StackActions.pop(2));
  };

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.warn("Don't know how to open URI: " + url);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerLeft: () => null,
          headerTitle: () => null,
          headerRight: () => <AntDesign name="close" size={24} color="black" />,
          headerTitleAlign: "left",
          headerShadowVisible: false,
        }}
      />
      <View
        style={{
          width: "100%",
          height: "100%",
          flex: 1,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 0,
          // backgroundColor: "yellow"
        }}
      >
        <Image
          source={require("@/assets/images/premiumBg.png")}
          alt="background image"
          style={{
            width: "100%",
            height: "100%",
            resizeMode: "cover",
          }}
        />
        {/* <ThemedText>I </ThemedText> */}
      </View>
      <TouchableOpacity
        style={{
          alignSelf: "flex-end",
          marginTop: 48,
          position: "absolute",
          marginRight: 16,
          zIndex: 999,
        }}
        onPress={() => {
          // router.back();
          handleGoBackTwice();
        }}
      >
        <AntDesign name="close" size={24} color="black" />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 4 }}
        style={styles.safeContainer}
      >
        <View style={styles.card}>
          <ThemedText style={styles.price}>
            Manage household tasks and responsibilities with Spondle
          </ThemedText>
          <ThemedText style={styles.basic}>
            Go premium and enjoy all features
          </ThemedText>
          {premiumFeatures &&
            premiumFeatures.map((item, idx) => (
              <View style={styles.check} key={idx}>
                <Image
                  source={require("@/assets/icons/checkmark-black.png")}
                  style={{
                    width: 14,
                    height: 14,
                    resizeMode: "contain",
                  }}
                />

                <ThemedText style={styles.title}>{item.title}</ThemedText>
              </View>
            ))}

          {/* SUBSCRIPTION BUTTONS */}
          <View
            style={{
              marginTop: 24,
              marginBottom: 60,
            }}
          >
            {plans.map((item: any, idx: number) => (
              <SubscriptionOption
                key={idx}
                title={item.title}
                subtitle={item.description}
                price={item.price}
                selected={item.value === userPlan ? true : false}
                onSelect={() => {
                  setUserPlan(item.value);
                }}
              />
            ))}
          </View>

          <Button
            title="Subscribe"
            onPress={() => openLink("https://app.parentco.co/subscriptions")}
            variant="primary"
            buttonStyle={{
              width: "100%",
              marginBottom: 12,
            }}
            textStyle={{
              color: "white",
              fontWeight: 700,
              fontSize: 14,
            }}
          />

          <ThemedText
            style={{
              fontSize: 10,
              lineHeight: 12,
              color: Colors["light"].neutral500,
              textAlign: "center",
              marginBottom: 60,
            }}
          >
            You’ll be charged £100 per year. You can cancel anytime.
          </ThemedText>
        </View>
      </ScrollView>
    </>
  );
};

export default Premium;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 80,
    // backgroundColor: Colors["light"].background,
    backgroundColor: "transparent",
    paddingBottom: 80,

    // backgroundColor: "purple"
  },
  card: {
    // backgroundColor: Colors["light"].primary,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  basic: {
    fontSize: 14,
    fontWeight: 400,
    color: Colors["light"].neutral600,
    marginBottom: 24,
  },
  price: {
    fontSize: 20,
    fontWeight: 700,
    color: Colors["light"].neutral600,
    marginBottom: 12,
  },
  check: {
    flexDirection: "row",
    gap: 13,
    marginBottom: 14,
    width: "94%",
  },
  title: {
    color: Colors["light"].neutral600,
    fontSize: 12,
    fontWeight: 400,
  },
});
