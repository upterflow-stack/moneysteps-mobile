import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ChildDashboardScreen from '../screens/ChildDashboardScreen';
import ParentDashboardScreen from '../screens/ParentDashboardScreen';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ParentDashboard" component={ParentDashboardScreen} />
      <Stack.Screen name="ChildDashboard" component={ChildDashboardScreen} />
    </Stack.Navigator>
  );
}
