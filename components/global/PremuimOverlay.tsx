// components/global/PremiumOverlay.tsx
import React from "react";
import { Modal, StyleSheet, View } from "react-native";
import { useAuthStore } from "@/store/auth";
import Premium from "../ui/Premium";

const PremiumOverlay = () => {
  const { openPremium, setOpenPremium } = useAuthStore();

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={openPremium}
      onRequestClose={() => setOpenPremium(false)}
    >
      <View style={styles.container}>
        <Premium />
      </View>
    </Modal>
  );
};

export default PremiumOverlay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
