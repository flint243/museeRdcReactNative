/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    
    <Tabs
        screenOptions={{
        tabBarActiveTintColor: '#ffd33d',
        headerStyle: {
          backgroundColor: '#25292e',
        },
        headerShadowVisible: false,
        headerTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#25292e',
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Accueil',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
          ),
       }} />
      <Tabs.Screen name="Evenements" options={{ title: 'Événements',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'calendar-sharp' : 'calendar-outline'} color={color} size={24} />
          ),
       }} />
        <Tabs.Screen name="Collections" options={{ title: 'Collections',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'albums-sharp' : 'albums-outline'} color={color} size={24} />
          ),
       }} />
      <Tabs.Screen name="Expositions" options={{ title: 'Expositions',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'images-sharp' : 'images-outline'} color={color} size={24} />
          ),
       }} />
    </Tabs>
  );
}
