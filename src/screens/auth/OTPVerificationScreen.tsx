import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { useAuth } from '../../navigation/AuthContext';
import axios from 'axios';
import { PrimaryButton } from '../../components/PrimaryButton';
import { InputField } from '../../components/InputField';
import { colors, typography, spacing, borderRadius } from '../../theme/theme';
import Icon from 'react-native-vector-icons/Feather';

type Props = NativeStackScreenProps<AuthStackParamList, 'OTPVerification'>;

export const OTPVerificationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { phone } = route.params;
  const [otp, setOtp] = useState('000000');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const handleVerify = async () => {
    setLoading(true);
    try {
      // 10.0.2.2 points to localhost on the host machine from an Android Emulator
      const response = await axios.post('http://10.0.2.2:5000/api/auth/verify-otp', {
        phone,
        otp
      });

      if (response.data.token) {
        await login(response.data.token);
      }
    } catch (error) {
      console.error('OTP Verification failed:', error);
      Alert.alert('Verification failed. Is the backend running?');
    } finally {
      setLoading(false);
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
          <Text style={styles.title}>Enter code</Text>
          <Text style={styles.subtitle}>
            Code sent to <Text style={styles.phoneHighlight}>{phone}</Text>
          </Text>
        </View>

        <View style={styles.otpContainer}>
          <InputField
            placeholder="000000"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
            style={styles.otpInput}
          />
        </View>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive code? </Text>
          <TouchableOpacity>
            <Text style={styles.resendLink}>Resend</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.spacer} />

        <PrimaryButton
          title={loading ? "Verifying..." : "Verify"}
          onPress={handleVerify}
          disabled={otp.length < 6 || loading}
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
  phoneHighlight: {
    color: colors.primary,
    fontWeight: '600',
  },
  otpContainer: {
    marginBottom: spacing.xl,
  },
  otpInput: {
    textAlign: 'center',
    fontSize: 32,
    letterSpacing: 16,
    fontWeight: '700',
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.lg,
    color: colors.text,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  resendLink: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  spacer: {
    flex: 1,
  },
});
