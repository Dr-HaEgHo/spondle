import { FC } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from "react-native";
import { Entypo } from "@expo/vector-icons"; // Assuming you're using Codicons via expo
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { ThemedText } from "../ThemedText";

interface propTypes {
  title?: string;
  items?: any[];
  icon?: ImageSourcePropType;
  onActionPress: () => void;
}

const LinkComponent: FC<propTypes> = ({
  title,
  items,
  icon,
  onActionPress,
}) => {
  return (
    <TouchableOpacity
      onPress={() => onActionPress()}
      style={styles.container}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <ThemedText style={styles.sectionTitle}>{title}</ThemedText>

        {icon && (
          <Image
            source={icon}
            style={{
              width: 18,
              height: 18,
              resizeMode: "contain",
            }}
          />
        )}
      </View>

      {items && items.length ? (
        <View style={styles.card}>
          {items.map((link, index: number) => {
            const isLast = index === items.length - 1;

            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  router.push(link.action);
                }}
                style={[styles.item, isLast && styles.lastItem]}
              >
                <View style={styles.iconTextRow}>
                  {link.icon && (
                    <Image
                      source={link.icon}
                      style={{
                        width: 18,
                        height: 18,
                        resizeMode: "contain",
                      }}
                    />
                  )}
                  <ThemedText style={styles.itemText}>{link.title}</ThemedText>
                </View>
                <ThemedText>
                  <Entypo name="chevron-right" size={18} color="#000" />{" "}
                </ThemedText>
              </TouchableOpacity>
            );
          })}
          <View style={styles.separator} />
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

export default LinkComponent;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 14,
    lineHeight: 14, 
    fontWeight: 500,
    color: Colors["light"].profileTitle,
    marginBottom: 8,
  },
  card: {
    backgroundColor: Colors["light"].profileBg,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors["light"].profileBorder,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors["light"].profileBorder,
    // backgroundColor:"orange"
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  iconTextRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemText: {
    marginLeft: 12,
    fontSize: 12,
    lineHeight: 14,
    color: "#374151",
  },
  separator: {
    height: 1,
    backgroundColor: Colors["light"].profileBorder,
    // marginLeft: 48, // aligns separator with text
  },
});
