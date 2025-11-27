/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import EvenementScreen from '../../app/(app)/(tabs)/Evenements';
import HomeScreen from '../../app/(app)/(tabs)/index'; // ou directement depuis /screens
import LoginScreen from '../../app/login'; // ou directement depuis /screens
import BilletterieScreen from '../../app/screens/BilletterieScreen';
import CheckoutScreen from '../../app/screens/CheckoutScreen';

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Événements" component={EvenementScreen} />
      <Tab.Screen name="Billetterie" component={BilletterieScreen} />
      <Tab.Screen name="Paiement" component={CheckoutScreen} />

      <Tab.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Accueil' }}
        />
    </Tab.Navigator>
  );
}
