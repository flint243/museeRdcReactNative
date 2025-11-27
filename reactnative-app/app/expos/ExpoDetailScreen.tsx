/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useRoute } from '@react-navigation/native';
import React from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';

export default function EventDetailScreen() {
  const route = useRoute();
  const { event } = route.params;

  const handleInscription = () => {
    // 🔗 futur appel API vers ton backend Symfony
    Alert.alert('Inscription', `Vous êtes inscrit à "${event.titre}"`);
  };

  const handleReservation = () => {
    Alert.alert('Réservation', `Votre place pour "${event.titre}" est réservée !`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Image source={event.image} style={{ width: '100%', height: 250, borderRadius: 8 }} />
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginVertical: 10 }}>{event.titre}</Text>
      <Text style={{ fontSize: 16, color: '#444', marginBottom: 20 }}>{event.description}</Text>

      {event.typeParticipation === 'inscription' && (
        <TouchableOpacity
          onPress={handleInscription}
          style={{ backgroundColor: '#007bff', padding: 12, borderRadius: 8 }}
        >
          <Text style={{ color: '#fff', textAlign: 'center' }}>S&apos;inscrire</Text>
        </TouchableOpacity>
      )}

      {event.typeParticipation === 'reservation' && (
        <TouchableOpacity
          onPress={handleReservation}
          style={{ backgroundColor: '#f0ad4e', padding: 12, borderRadius: 8 }}
        >
          <Text style={{ color: '#fff', textAlign: 'center' }}>Réserver</Text>
        </TouchableOpacity>
      )}

      {event.typeParticipation === 'libre' && (
        <Text style={{ color: 'green', fontWeight: 'bold', marginTop: 12 }}>
          Accès libre sans inscription.
        </Text>
      )}
    </View>
  );
}
