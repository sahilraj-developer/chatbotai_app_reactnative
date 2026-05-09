import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors, typography, spacing } from '../../theme/theme';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import Icon from 'react-native-vector-icons/Feather';

export const CreateBotScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create Bot</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.avatarUpload}>
          <View style={styles.avatarPlaceholder}>
            <Icon name="camera" size={32} color={colors.textSecondary} />
          </View>
          <Text style={styles.uploadText}>Upload Logo</Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Bot Name"
            placeholder="e.g. Travel Advisor"
          />
          <InputField
            label="Description"
            placeholder="What does this bot do?"
            multiline
            numberOfLines={3}
            style={styles.textArea}
          />
          <InputField
            label="System Prompt"
            placeholder="You are a helpful travel advisor..."
            multiline
            numberOfLines={5}
            style={styles.textArea}
          />

          <PrimaryButton
            title="Create Bot"
            onPress={() => {}}
            style={styles.submitButton}
          />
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
  avatarUpload: {
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    marginBottom: spacing.sm,
  },
  uploadText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  form: {
    paddingHorizontal: spacing.lg,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: spacing.md,
  },
  submitButton: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
});
