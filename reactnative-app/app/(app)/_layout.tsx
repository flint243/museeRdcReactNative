/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { router, Stack } from "expo-router";
import { useEffect } from "react";
import { useAuthSession } from "../../src/context/AuthProvider";


export default function ProtectedLayout() {
  const { token, isLoading } = useAuthSession();

  useEffect(() => {
    if (!isLoading && !token.current) {
      router.replace("/login");
    }
  }, [isLoading]);

  if (isLoading) {
    // 👇 Petite vue de chargement (évite l’écran blanc)
    return null;
  }

  if (!token.current) {
    // 👇 On attend la redirection vers /login (évite écran blanc)
    return null;
  }

  return (
    <>
    <Stack 
      screenOptions={{
        headerStyle: { backgroundColor: '#25292e' },
        headerTintColor: 'red',
        headerShadowVisible: false,
      }}
    />
      
    </>
  );
}
