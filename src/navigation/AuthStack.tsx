import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PhoneSignInScreen } from '../screens/auth/PhoneSignInScreen';
import { OTPVerificationScreen } from '../screens/auth/OTPVerificationScreen';

export type AuthStackParamList = {
  PhoneSignIn: undefined;
  OTPVerification: { phone: string };
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PhoneSignIn" component={PhoneSignInScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
    </Stack.Navigator>
  );
};
