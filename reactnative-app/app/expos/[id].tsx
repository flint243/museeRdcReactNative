/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Données temporaires (à remplacer par un fetch API si tu veux les récupérer dynamiquement)
const evenements = [
  {
    id: '1',
    titre: 'Masques traditionnels',
    description: 'Découvrez les masques anciens de la RDC.',
    image: require('../../assets/images/arts/masque.jpg'),
    typeParticipation: 'inscription',
  },
  {
    id: '2',
    titre: 'Art et culture contemporaine',
    description: 'Une exposition sur les artistes modernes du Congo.',
    image: require('../../assets/images/arts/peinture.jpg'),
    typeParticipation: 'reservation',
  },
  {
    id: '3',
    titre: 'Sculptures ancestrales',
    description: 'Un voyage à travers le patrimoine sculptural congolais.',
    image: require('../../assets/images/arts/sculpture.jpg'),
    typeParticipation: 'libre',
  },
];

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams();
  const event = evenements.find((e) => e.id === id);

  // Champs du formulaire
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [loading, setLoading] = useState(false);

  if (!event) return <Text>Événement introuvable</Text>;

  const handleSubmit = async () => {
    if (!nom || !email || !telephone) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('https://ton-api-symfony.fr/api/inscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom,
          email,
          telephone,
          evenement_id: event.id,
        }),
      });

      if (response.ok) {
        Alert.alert('Succès', 'Votre inscription a bien été enregistrée 🎉');
        setNom('');
        setEmail('');
        setTelephone('');
      } else {
        const errText = await response.text();
        Alert.alert('Erreur serveur', errText);
      }
    } catch (err) {
      Alert.alert('Erreur réseau', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReservation = () => {
    Alert.alert('Réservation', `Votre place est réservée pour "${event.titre}"`);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff', padding: 16, }}>
      <Stack.Screen options={{ title: event.titre }} />

      <Image source={event.image} style={{ width: '100%', height: 250, borderRadius: 8 }} />
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginVertical: 10 }}>{event.titre}</Text>
      <Text style={{ color: '#444', marginBottom: 20 }}>{event.description}</Text>

      {/* Participation libre */}
      {event.typeParticipation === 'libre' && (
        <Text style={{ color: 'green', fontWeight: 'bold', marginTop: 12 }}>
          Accès libre sans inscription
        </Text>
      )}

      {/* Formulaire d’inscription */}
      {event.typeParticipation === 'inscription' && (
        <View style={{ marginTop: 10, marginBottom: 50 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 10 }}>
            Formulaire d’inscription
          </Text>

          <TextInput
            placeholder="Votre nom complet"
            value={nom}
            onChangeText={setNom}
            style={styles.input}
          />
          <TextInput
            placeholder="Votre email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
          <TextInput
            placeholder="Votre téléphone"
            keyboardType="phone-pad"
            value={telephone}
            onChangeText={setTelephone}
            style={styles.input}
          />

          <TouchableOpacity
            onPress={handleSubmit}
            style={{
              backgroundColor: '#007bff',
              padding: 12,
              borderRadius: 8,
              marginTop: 10,
            }}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={{ color: '#fff', textAlign: 'center' }}>S&apos;inscrire</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* Réservation simple */}
      {event.typeParticipation === 'reservation' && (
        <TouchableOpacity
          onPress={handleReservation}
          style={{
            backgroundColor: '#f0ad4e',
            padding: 12,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: '#fff', textAlign: 'center' }}>Réserver</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = {
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
};
