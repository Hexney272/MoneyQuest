import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LessonsStackParamList } from './types';
import LessonsListScreen from '../screens/lessons/LessonsListScreen';
import LessonDetailScreen from '../screens/lessons/LessonDetailScreen';
import LessonCompleteScreen from '../screens/lessons/LessonCompleteScreen';

const Stack = createNativeStackNavigator<LessonsStackParamList>();

export function LessonsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LessonsList" component={LessonsListScreen} />
      <Stack.Screen name="LessonDetail" component={LessonDetailScreen} />
      <Stack.Screen name="LessonComplete" component={LessonCompleteScreen} />
    </Stack.Navigator>
  );
}
