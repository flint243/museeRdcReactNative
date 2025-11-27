/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
// src/navigation/RootNavigator.tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import LoginScreen from '../../app/(tabs)/login'; // ton login
import TabsNavigator from './TabsNavigator';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Page de login en premier */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Puis ton app principale */}
        <Stack.Screen name="MainTabs" component={TabsNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
