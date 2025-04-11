import React from "react";
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import { Feather } from "@expo/vector-icons";

type NotificationModalProps = {
  visible: boolean;
  onClose: (event: GestureResponderEvent) => void;
  onEnable?: () => void;
  children?: React.ReactNode;
  image?: React.ReactNode;
  title: string;
  subtitle: string;
};

export const NotificationModal: React.FC<NotificationModalProps> = ({
  visible,
  onClose,
  onEnable,
  image,
  title,
  subtitle,
  children
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {
            image && image
          }

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>
            {subtitle}
          </Text>

          <View style={styles.actions}>
            {children}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingTop: 34,
    paddingBottom: 14,
    alignItems: "center",
  },
  icon: {
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "black",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#1D1D1D",
    textAlign: "center",
    marginBottom: 20,
    width: "80%"
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  cancelButton: {
    backgroundColor: "#f2f2f2",
  },
  enableButton: {
    backgroundColor: "#007aff",
  },
  cancelText: {
    color: "#555",
    fontWeight: "500",
  },
  enableText: {
    color: "#fff",
    fontWeight: "600",
  },
});
