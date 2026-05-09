import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { colors, typography, spacing } from '../../theme/theme';
import { Avatar } from '../../components/Avatar';
import Icon from 'react-native-vector-icons/Feather';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

interface Props {
  navigation: NavigationProp;
}

const mockChats = [
  { id: '1', name: 'StarryAI', message: 'Hello! How can I help you today?', time: '10:00 AM', unread: 2 },
  { id: '2', name: 'DesignBot', message: 'Here are the latest design trends.', time: 'Yesterday', unread: 0 },
  { id: '3', name: 'CodeHelper', message: 'Your code looks good!', time: 'Yesterday', unread: 0 },
];

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const renderItem = ({ item }: { item: typeof mockChats[0] }) => (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => navigation.navigate('Chat', { botId: item.id, botName: item.name })}
    >
      <Avatar source={{ uri: `https://ui-avatars.com/api/?name=${item.name}&background=6D5FFD&color=fff` }} isOnline />
      <View style={styles.chatInfo}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <View style={styles.chatFooter}>
          <Text style={styles.chatMessage} numberOfLines={1}>
            {item.message}
          </Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Chats</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="search" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockChats}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={renderSeparator}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.h2,
  },
  iconButton: {
    padding: spacing.xs,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  chatInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  chatName: {
    ...typography.h3,
    fontSize: 18,
  },
  chatTime: {
    ...typography.bodySmall,
  },
  chatFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatMessage: {
    ...typography.body,
    color: colors.textSecondary,
    flex: 1,
    marginRight: spacing.sm,
  },
  unreadBadge: {
    backgroundColor: colors.primary,
    borderRadius: spacing.md,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: spacing.xs - 2,
    minWidth: 20,
    alignItems: 'center',
  },
  unreadText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
});
