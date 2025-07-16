import React from "react";
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
  ViewStyle,
  TextStyle,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Image } from "react-native";
import { ThemedText } from "../ThemedText";

type NotificationModalProps = {
  visible: boolean;
  onClose: (event: GestureResponderEvent) => void;
  onEnable?: () => void;
  children?: React.ReactNode;
  image?: React.ReactNode;
  title: string;
  actionStyles?: ViewStyle;
  subtitle?: string;
  setClose?: Function;
  titleStyles?: TextStyle;
};

export const NotificationModal: React.FC<NotificationModalProps> = ({
  visible,
  onClose,
  onEnable,
  image,
  title,
  subtitle,
  actionStyles,
  setClose,
  titleStyles,
  children,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.overlay}>
          <View style={styles.align}>
            <View style={styles.modal}>
              {image && image}

              <ThemedText style={[styles.title, titleStyles]}>
                {title}
              </ThemedText>
              {subtitle && (
                <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
              )}

              <View style={[styles.actions, actionStyles]}>{children}</View>
            </View>
            {setClose ? (
              <TouchableOpacity
                onPress={() => setClose(false)}
                style={styles.close}
              >
                <Image
                  source={require("@/assets/icons/closemodal.png")}
                  style={{
                    width: 24,
                    height: 24,
                    resizeMode: "contain",
                  }}
                />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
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
  close: {
    alignSelf: "flex-start",
  },
  align: {
    width: "100%",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "black",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12,
    color: "#1D1D1D",
    textAlign: "center",
    marginBottom: 20,
    width: "80%",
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
