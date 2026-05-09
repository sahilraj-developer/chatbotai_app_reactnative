import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/main/HomeScreen';
import { DiscoverScreen } from '../screens/main/DiscoverScreen';
import { CreateBotScreen } from '../screens/main/CreateBotScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import Icon from 'react-native-vector-icons/Feather';
import { colors } from '../theme/theme';

export type MainTabParamList = {
  Home: undefined;
  Discover: undefined;
  CreateBot: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'home';

          if (route.name === 'Home') {
            iconName = 'message-square';
          } else if (route.name === 'Discover') {
            iconName = 'compass';
          } else if (route.name === 'CreateBot') {
            iconName = 'plus-circle';
          } else if (route.name === 'Profile') {
            iconName = 'user';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor: colors.background,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Chat' }} />
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="CreateBot" component={CreateBotScreen} options={{ tabBarLabel: 'Create' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Me' }} />
    </Tab.Navigator>
  );
};
