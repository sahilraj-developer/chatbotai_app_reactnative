import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { colors, typography, spacing, borderRadius } from '../../theme/theme';
import { InputField } from '../../components/InputField';
import Icon from 'react-native-vector-icons/Feather';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

interface Props {
  navigation: NavigationProp;
}

const CATEGORIES = ['All', 'Assistant', 'Education', 'Entertainment', 'Productivity'];

const BOTS = [
  { id: '1', name: 'Study Buddy', category: 'Education', rating: '4.9' },
  { id: '2', name: 'Joke Bot', category: 'Entertainment', rating: '4.8' },
  { id: '3', name: 'Code Expert', category: 'Productivity', rating: '5.0' },
  { id: '4', name: 'Fitness Coach', category: 'Assistant', rating: '4.7' },
];

export const DiscoverScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <InputField
            placeholder="Search AI bots..."
            leftIcon="search"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {CATEGORIES.map((category, index) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                index === 0 ? styles.categoryChipActive : null,
              ]}
            >
              <Text style={[
                styles.categoryText,
                index === 0 ? styles.categoryTextActive : null,
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.botsGrid}>
          {BOTS.map((bot) => (
            <TouchableOpacity 
              key={bot.id} 
              style={styles.botCard}
              onPress={() => navigation.navigate('Chat', { botId: bot.id, botName: bot.name })}
            >
              <View style={styles.botImagePlaceholder}>
                <Icon name="cpu" size={32} color={colors.primary} />
              </View>
              <Text style={styles.botName}>{bot.name}</Text>
              <Text style={styles.botCategory}>{bot.category}</Text>
              <View style={styles.ratingContainer}>
                <Icon name="star" size={14} color={colors.warning} />
                <Text style={styles.ratingText}>{bot.rating}</Text>
              </View>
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
  searchContainer: {
    paddingHorizontal: spacing.lg,
  },
  categoryScroll: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    backgroundColor: colors.card,
    marginRight: spacing.sm,
    height: 36,
    justifyContent: 'center',
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  categoryTextActive: {
    color: colors.white,
  },
  botsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    justifyContent: 'space-between',
  },
  botCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  botImagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  botName: {
    ...typography.h3,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 2,
  },
  botCategory: {
    ...typography.bodySmall,
    marginBottom: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    ...typography.bodySmall,
    marginLeft: 4,
    fontWeight: '600',
  },
});
