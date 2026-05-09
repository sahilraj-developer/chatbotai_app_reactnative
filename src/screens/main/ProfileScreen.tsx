import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../../theme/theme';
import { useAuth } from '../../navigation/AuthContext';
import { Avatar } from '../../components/Avatar';
import Icon from 'react-native-vector-icons/Feather';

const MENU_ITEMS = [
  { id: '1', title: 'Edit Profile', icon: 'user' },
  { id: '2', title: 'Subscription', icon: 'star', color: colors.warning },
  { id: '3', title: 'Notifications', icon: 'bell' },
  { id: '4', title: 'Security', icon: 'shield' },
  { id: '5', title: 'Help Center', icon: 'help-circle' },
  { id: '6', title: 'Logout', icon: 'log-out', color: colors.error },
];

export const ProfileScreen = () => {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Avatar 
            source={{ uri: 'https://ui-avatars.com/api/?name=User&background=6D5FFD&color=fff' }} 
            size={80} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>John Doe</Text>
            <Text style={styles.profileEmail}>john.doe@example.com</Text>
          </View>
        </View>

        <View style={styles.premiumBanner}>
          <View>
            <Text style={styles.premiumTitle}>Upgrade to PRO</Text>
            <Text style={styles.premiumText}>Get unlimited AI chats</Text>
          </View>
          <Icon name="chevron-right" size={20} color={colors.white} />
        </View>

        <View style={styles.menuContainer}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.menuItem}
              onPress={() => item.title === 'Logout' ? logout() : null}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: item.color ? `${item.color}20` : colors.card }]}>
                  <Icon name={item.icon} size={20} color={item.color || colors.text} />
                </View>
                <Text style={[styles.menuItemTitle, item.color && { color: item.color }]}>
                  {item.title}
                </Text>
              </View>
              {item.title !== 'Logout' && (
                <Icon name="chevron-right" size={20} color={colors.textSecondary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.h2,
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  profileInfo: {
    marginLeft: spacing.md,
  },
  profileName: {
    ...typography.h3,
    marginBottom: 4,
  },
  profileEmail: {
    ...typography.body,
    color: colors.textSecondary,
  },
  premiumBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xl,
  },
  premiumTitle: {
    ...typography.h3,
    color: colors.white,
    marginBottom: 4,
  },
  premiumText: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.8)',
  },
  menuContainer: {
    paddingHorizontal: spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  menuItemTitle: {
    ...typography.body,
    fontWeight: '500',
  },
});
