/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import MentionsCpnt from '@/components/MentionsCpnt';
import { Text, View } from 'react-native';

export default function MentionsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Mentions légales</Text>
      <MentionsCpnt />
    </View>
  );
}
