/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import axios from 'axios';
import { Stack, useLocalSearchParams } from 'expo-router';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { useAuthSession } from "../../src/context/AuthProvider";

// ✅ URL API selon l'émulateur / simulator
 const API_URL = Platform.OS === 'android'
  ? 'http://10.0.2.2:8000/api'
  : 'http://127.0.0.1:8000/api';

type JwtPayload = {
  email: string;
  username: string;
  roles: string[];
};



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
  const { user } = useAuth();
  const { id } = useLocalSearchParams();
  const event = evenements.find((e) => e.id === id);

  const auth = useAuthSession();

  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [nbPersonne, setNombrePersonnes] = useState('');
  const [loading, setLoading] = useState(false);

    useEffect(() => {
    if (!auth.token.current) return;

      try {
        const payload = jwtDecode<{ email: string }>(auth.token.current);
        setEmail(payload.email);
      } catch (e) {
        console.error("Erreur decode JWT :", e);
      }
    }, []);

  
    useEffect(() => {
      console.log("Token actuel :", auth.token.current);
    }, []);

     useEffect(() => {
      console.log('👤 Event user connecté :', auth?.username);
    }, []);


    if (!event) return <Text>Événement introuvable</Text>;

  const handleSubmit = async () => {
    if (!nom || !email || !nbPersonne) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    const userToken = auth.token.current;
    if (!userToken) {
      Alert.alert('Erreur', 'Utilisateur non connecté.');
      return;
    }

    setLoading(true);

    try {
      console.log("📌 ID envoyé au backend :", event?.id);
      console.log("Nom envoyé au backend :", nom);
      console.log("Email envoyé au backend :", email);
      console.log("Nb de personne envoyé au backend :", nbPersonne);

      if (!nbPersonne || isNaN(Number(nbPersonne))) {
  Alert.alert('Erreur', 'Veuillez entrer un nombre valide de personnes');
  return;
}
     
      const response = await axios.post(`${API_URL}/inscriptionEvents`,
        { evenement_id: event.id,
          nom,
          email,
          nombrePersonnes: Number(nbPersonne)
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      Alert.alert('Succès', 'Votre inscription a bien été enregistrée 🎉');
      setNom('');
      setEmail('');
      setNombrePersonnes('');
      return response.data;
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Erreur',
        err.response?.data?.message || err.message || 'Erreur serveur'
      );
    } finally {
      setLoading(false);
    }
  };
  
  const handleReservation = () => {
    Alert.alert('Réservation', `Votre place est réservée pour "${event.titre}"`);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
        <View>
          <Text>
            {nom ? `👤 ${nom}` : "Utilisateur connecté"}
          </Text>
        </View>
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
            placeholder="Nombre de personnes"
            value={nbPersonne}
            onChangeText={setNombrePersonnes}
            style={styles.input}
            keyboardType="numeric"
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
              <Text style={{ color: '#fff', textAlign: 'center' }}>S'inscrire</Text>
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
