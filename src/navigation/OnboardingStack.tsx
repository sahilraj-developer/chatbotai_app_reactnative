import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/onboarding/SplashScreen';
import { WelcomeCarouselScreen } from '../screens/onboarding/WelcomeCarouselScreen';
import { AuthSelectionScreen } from '../screens/onboarding/AuthSelectionScreen';

export type OnboardingStackParamList = {
  Splash: undefined;
  WelcomeCarousel: undefined;
  AuthSelection: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export const OnboardingStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="WelcomeCarousel" component={WelcomeCarouselScreen} />
      <Stack.Screen name="AuthSelection" component={AuthSelectionScreen} />
    </Stack.Navigator>
  );
};
