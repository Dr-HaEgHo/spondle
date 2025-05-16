import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

type NudgeNotificationCardProps = {
  initial?: string;
  message: string;
  url: string;
  onView: () => void;
  onCancel: () => void;

};

const NotificationNudgeCard: React.FC<NudgeNotificationCardProps> = ({
  initial,
  message,
  url,
  onView,
  onCancel
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatarWrapper}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>{initial ?? 'P'}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.message}>{message}</Text>
        <View style={styles.buttons}>
          {
            url !== null && <TouchableOpacity onPress={onView} style={styles.viewButton}>
            <Text style={styles.viewText}>View</Text>
          </TouchableOpacity>
          }
          <TouchableOpacity onPress={onCancel} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default NotificationNudgeCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'flex-start',
    backgroundColor: '#fff',
  },
  avatarWrapper: {
    marginRight: 28,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFEFE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    fontWeight: 'bold',
    color: '#F75B00',
    fontSize: 24
  },
  content: {
    flex: 1,
  },
  message: {
    marginBottom: 12,
    fontSize: 14,
    color: '#222',
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
  },
  viewButton: {
    backgroundColor: '#F75B00',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  viewText: {
    color: '#fff',
    fontWeight: '600',
  },
  cancelButton: {
    borderColor: '#F75B00',
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  cancelText: {
    color: '#F75B00',
    fontWeight: '600',
  },
});
