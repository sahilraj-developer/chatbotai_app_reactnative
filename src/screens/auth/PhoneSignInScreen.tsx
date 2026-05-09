import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import axios from 'axios';
import { PrimaryButton } from '../../components/PrimaryButton';
import { InputField } from '../../components/InputField';
import { colors, typography, spacing } from '../../theme/theme';
import Icon from 'react-native-vector-icons/Feather';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'PhoneSignIn'>;

interface Props {
  navigation: NavigationProp;
}

export const PhoneSignInScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (phone.length > 5) {
      setLoading(true);
      try {
        await axios.post('http://10.0.2.2:5000/api/auth/request-otp', { phone });
        navigation.navigate('OTPVerification', { phone });
      } catch (error) {
        console.error('Failed to request OTP:', error);
        Alert.alert('Failed to send OTP. Is the backend running?');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Continue with Phone</Text>
          <Text style={styles.subtitle}>
            Enter your mobile number to get a verification code.
          </Text>
        </View>

        <View style={styles.inputWrapper}>
          <InputField
            placeholder="Mobile Number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            leftIcon="phone"
          />
        </View>

        <View style={styles.spacer} />

        <PrimaryButton
          title={loading ? "Sending..." : "Continue"}
          onPress={handleContinue}
          disabled={phone.length < 5 || loading}
        />
      </View>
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
  backButton: {
    padding: spacing.xs,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  textContainer: {
    marginBottom: spacing.xxl,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  inputWrapper: {
    marginBottom: spacing.xl,
  },
  spacer: {
    flex: 1,
  },
});
