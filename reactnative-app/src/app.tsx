/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
