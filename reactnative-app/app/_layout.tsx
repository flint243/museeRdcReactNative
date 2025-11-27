/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
// app/_layout.tsx

import { Stack } from "expo-router";
import AuthProvider from "../src/context/AuthProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{
        headerStyle: { backgroundColor: '#25292e' },
        headerTintColor: 'green',
        headerShadowVisible: false,
      }} />
    </AuthProvider>
  );
}

