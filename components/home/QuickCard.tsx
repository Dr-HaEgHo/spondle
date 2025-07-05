import { NameCardProps } from "@/app/(dashboard)/messages/messages-home";
import { FC } from "react";
import {
  Image,
  ImageSourcePropType,
  TouchableOpacity,
  View,
} from "react-native";
import { ThemedText } from "../ThemedText";
import { Colors } from "@/constants/Colors";

export interface QuickActionCardProps {
  image: ImageSourcePropType;
  id: string;
  role: string;
  name: string;
  handlePress: () => void;
}

export const QuickCard: FC<QuickActionCardProps> = ({
  image,
  id,
  role = "",
  name = "",
  handlePress,
}) => {
  return (
    <TouchableOpacity
      onPress={() => handlePress()}
      style={{
        flexDirection: "row",
        gap: 8,
        alignItems: "center",
        paddingVertical: 6,
        paddingHorizontal: 6
        // backgroundColor: "orange",
      }}
    >
      <View
        style={{
          height: 16,
          width: 16,
          // borderRadius: 24,
          overflow: "hidden",
          // backgroundColor: "#D9d9d9",
          gap: 16,
        }}
      >
        <Image
          source={image}
          style={{
            width: "100%",
            height: "100%",
            resizeMode: "contain",
          }}
        />
      </View>
      <View
        style={{
          alignItems: "center",
        }}
      >
        {/* <ThemedText
          style={{
            fontSize: 12,
            lineHeight: 12,
            fontWeight: 600,
            color: Colors["light"].neutral700,
            marginBottom: 2
          }}
        >
          {role}
        </ThemedText> */}
        <ThemedText
          style={{
            fontSize: 10,
            lineHeight: 10,
            fontWeight: 400,
            color: Colors["light"].neutral500,
          }}
        >
          {name}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
};
