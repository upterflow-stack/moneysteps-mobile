import React from 'react';

import { useAppContext } from '../context-or-store/AppContext';
import AppStack from './AppStack';
import AuthStack from './AuthStack';

export default function AppNavigator() {
  const { isAuthenticated } = useAppContext();

  return isAuthenticated ? <AppStack /> : <AuthStack />;
}
