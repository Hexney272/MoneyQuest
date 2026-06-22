import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LeaderboardStackParamList } from './types';
import LeaderboardScreen from '../screens/leaderboard/LeaderboardScreen';

const Stack = createNativeStackNavigator<LeaderboardStackParamList>();

export function LeaderboardStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
    </Stack.Navigator>
  );
}
