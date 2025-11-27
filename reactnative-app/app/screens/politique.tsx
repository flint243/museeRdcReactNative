/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { Text, View } from 'react-native';
import PolitiqueCpnt from '../../src/components/PolitiqueCpnt';

export default function PolitiqueScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Écran Politique</Text>
      <PolitiqueCpnt />
    </View>
  );
}
