/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function ModalScreen() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Ceci est un modal 🎭</Text>
      <Button title="Fermer" onPress={() => router.back()} />
    </View>
  );
}
