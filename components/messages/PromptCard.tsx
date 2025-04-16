import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

type ListItem = {
  id?: number;
  type?: 'message' | 'tool' | 'prompt';
  title?: string;
  subtitle?: string;
  timestamp?: string;
  unreadCount?: number;
  tag?: string;
  icon?: any; // image source (local or remote)
};

interface Props {
  item: ListItem;
}

const PromptCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.container}>
      <Image source={item.icon} style={styles.icon} />

      <View style={styles.content}>
        {/* Tag and Timestamp Row */}
        <View style={styles.headerRow}>
          {item.tag && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.tag.toUpperCase()}</Text>
            </View>
          )}
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {item.title}
        </Text>

        {/* Subtitle */}
        <Text style={styles.subtitle} numberOfLines={1} ellipsizeMode="tail">
          {item.subtitle}
        </Text>
      </View>

      {/* Unread badge */}
      {item.unreadCount !== undefined && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.unreadCount}</Text>
        </View>
      )}
    </View>
  );
};

export default PromptCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    marginRight: 19,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  tag: {
    backgroundColor: '#FFEFE6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginRight: 8,
    maxWidth: '70%',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF5C00',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C1C1E',
    lineHeight: 24
  },
  subtitle: {
    fontSize: 14,
    color: '#6E6E73',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#FF3B30',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  badgeText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
  },
});
