/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { Image } from 'expo-image';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

type Props = {
  evenement: {
    id: string;
    titre: string;
    description: string;
    date: string;
    image?: string;
    typeParticipation: 'inscription' | 'reservation' | 'libre';
  };
  onPress: (id: string) => void;
};

export default function EvenementCard({ evenement, onPress }: Props) {
  return (
    <View style={styles.card}>
      {evenement.image && <Image source={{ uri: evenement.image }} style={styles.cardImage} />}
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{evenement.titre}</Text>
        <Text style={styles.cardDate}>{new Date(evenement.date).toLocaleString()}</Text>
        <Text style={styles.cardDesc}>
          {evenement.description.length > 100 ? evenement.description.substring(0, 100) + '...' : evenement.description}
        </Text>
        {evenement.typeParticipation !== 'libre' ? (
          <TouchableOpacity style={evenement.typeParticipation === 'inscription' ? styles.btnPrimary : styles.btnWarning} onPress={() => onPress(evenement.id)}>
            <Text style={styles.btnText}>{evenement.typeParticipation === 'inscription' ? "S'inscrire" : "Réserver"}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.badge}>Participation libre</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: width * 0.7, marginRight: 15, borderRadius: 10, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },
  cardImage: { width: '100%', height: 150, borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  cardBody: { padding: 10 },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  cardDate: { fontSize: 12, color: '#555', marginVertical: 3 },
  cardDesc: { fontSize: 14, marginBottom: 10 },
  btnPrimary: { backgroundColor: '#0d6efd', padding: 8, borderRadius: 5, alignItems: 'center', marginBottom: 5 },
  btnWarning: { backgroundColor: '#ffc107', padding: 8, borderRadius: 5, alignItems: 'center', marginBottom: 5 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  badge: { backgroundColor: 'green', color: '#fff', padding: 6, textAlign: 'center', borderRadius: 5 },
});
