/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useNavigation } from 'expo-router';
import { useLayoutEffect } from 'react';
import { Text, View } from 'react-native';
import ContactForm from '../../src/components/ContactForm';

export default function ContactScreen() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Contact',
      headerStyle: { backgroundColor: '#25292e' },
      headerTintColor: '#ef8b08ff',
      headerShadowVisible: false,
    });
  }, [navigation]);
  return (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', top: 50}}>
      <Text>Écran Contact</Text>
      <Text>Contactez-nous pour toute question ou assistance.</Text>
      <ContactForm />
    </View>
  );
}
