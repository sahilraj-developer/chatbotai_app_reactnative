import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, typography, spacing } from '../../theme/theme';
import Icon from 'react-native-vector-icons/Feather';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Welcome'>;

interface Props {
  navigation: NavigationProp;
}

export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Icon name="message-circle" size={80} color={colors.primary} />
          <Text style={styles.title}>Welcome to StarryAI</Text>
          <Text style={styles.subtitle}>
            Your personal AI assistant and chat companion.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Continue with Phone"
            onPress={() => navigation.navigate('PhoneSignIn')}
            style={styles.button}
          />
          <PrimaryButton
            title="Continue with Google"
            variant="outline"
            onPress={() => {}}
            style={styles.button}
          />
          <PrimaryButton
            title="Continue with Apple"
            variant="outline"
            onPress={() => {}}
            style={styles.button}
          />
        </View>
        
        <Text style={styles.termsText}>
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: spacing.xxl * 2,
  },
  title: {
    ...typography.h2,
    marginTop: spacing.xl,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  buttonContainer: {
    marginTop: 'auto',
    marginBottom: spacing.xl,
  },
  button: {
    marginBottom: spacing.md,
  },
  termsText: {
    ...typography.bodySmall,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
