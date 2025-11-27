/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { StyleSheet, Text, View } from 'react-native';

export default function CheckoutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paiement</Text>
      <Text>Ici on intégrera Stripe ou Mobile Money</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold' },
});
