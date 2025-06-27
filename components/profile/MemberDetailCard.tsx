import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedText } from "../ThemedText";

type Props = {
  name: string;
  email: string;
  role: string;
  avatar: any; // require(...) or { uri: '...' }
  onRolePress: () => void;
  onOptionsPress: () => void;
};

const MemberDetailCard: React.FC<Props> = ({
  name,
  email,
  role,
  avatar,
  onRolePress,
  onOptionsPress,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Image source={avatar} style={styles.avatar} />

        <View style={{
          flex:1
        }}>
          <View style={styles.userInfo}>
            <View>
              <ThemedText style={styles.name}>{name}</ThemedText>
              <ThemedText style={styles.email}>{email}</ThemedText>
            </View>
            <TouchableOpacity onPress={onOptionsPress}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#FF4D00" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.roleButton} onPress={onRolePress}>
            <ThemedText style={styles.roleText}>{role}Mum</ThemedText>
            <Ionicons name="chevron-down" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default MemberDetailCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF5F0",
    padding: 16,
    borderRadius: 20,
    marginBottom: 24,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  userInfo: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between"
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    fontSize: 14,
    lineHeight: 14,
    fontWeight: "400",
    color: "#FF4D00",
  },
  email: {
    fontSize: 14,
    fontWeight: "400",
    color: "#FF4D00",
    marginTop: 2,
  },
  roleButton: {
    marginTop: 12,
    backgroundColor: "#FF4D00",
    paddingVertical: 7,
    paddingHorizontal: 11,
    borderRadius: 10,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  roleText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
});
