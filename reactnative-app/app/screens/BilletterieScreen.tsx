/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */

import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

interface Tarifs {
  adulte: number;
  etudiant: number;
  expatrie: number;
}

interface Quantites {
  adulte: number;
  etudiant: number;
  expatrie: number;
  enfant: number;
}

export default function BilletterieScreen() {
  const [tarifs] = useState<Tarifs>({
    adulte: 10,
    etudiant: 5,
    expatrie: 8,
  });

  const [quantites, setQuantites] = useState<Quantites>({
    adulte: 0,
    etudiant: 0,
    expatrie: 0,
    enfant: 0,
  });

  const [total, setTotal] = useState<number | null>(null);

  const handleChange = (key: keyof Quantites, value: string) => {
    const num = parseInt(value, 10) || 0;
    setQuantites(prev => ({ ...prev, [key]: num }));
  };

  const calculerTotal = () => {
    const totalCalculé =
      quantites.adulte * tarifs.adulte +
      quantites.etudiant * tarifs.etudiant +
      quantites.expatrie * tarifs.expatrie;
    setTotal(totalCalculé);

    Alert.alert('Total calculé', `Montant à payer : ${totalCalculé} $`);
  };

  const handlePaiement = () => {
    Alert.alert('Paiement', 'Simuler ici le paiement avec Stripe ou autre.');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Billetterie</Text>
      <Text style={styles.warning}>
        Pensez à effectuer votre réservation ou votre inscription pour l’événement de votre choix !
      </Text>

      <View style={styles.table}>
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>Type de billet</Text>
          <Text style={styles.headerCell}>Tarif</Text>
          <Text style={styles.headerCell}>Quantité</Text>
        </View>

        {[
          { label: 'Adulte', key: 'adulte', tarif: tarifs.adulte },
          { label: 'Étudiant', key: 'etudiant', tarif: tarifs.etudiant },
          { label: 'Expatrié', key: 'expatrie', tarif: tarifs.expatrie },
          { label: 'Enfant', key: 'enfant', tarif: 0 },
        ].map(({ label, key, tarif }) => (
          <View key={key} style={styles.row}>
            <Text style={styles.cell}>{label}</Text>
            <Text style={styles.cell}>{tarif > 0 ? `${tarif} $` : 'Gratuit'}</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={quantites[key as keyof Quantites].toString()}
              onChangeText={value => handleChange(key as keyof Quantites, value)}
            />
          </View>
        ))}
      </View>

      <Button title="Calculer le total" onPress={calculerTotal} />

      {total !== null && (
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total à payer : {total} $</Text>

          {total > 0 ? (
            <Button title="Payer" color="#28a745" onPress={handlePaiement} />
          ) : (
            <Text style={styles.freeText}>Pas de paiement nécessaire 🎉</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  warning: {
    backgroundColor: '#ffc107',
    color: '#000',
    padding: 10,
    borderRadius: 6,
    marginBottom: 16,
    textAlign: 'center',
  },
  table: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    paddingVertical: 8,
  },
  headerCell: {
    flex: 1,
    fontWeight: '600',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 8,
    alignItems: 'center',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 6,
    textAlign: 'center',
    marginHorizontal: 4,
  },
  totalContainer: {
    marginTop: 20,
    backgroundColor: '#e9ecef',
    padding: 15,
    borderRadius: 8,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  freeText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#28a745',
    marginTop: 10,
  },
});
