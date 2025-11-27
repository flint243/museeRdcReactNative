/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { Link, useRouter } from 'expo-router';
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Carousel from '../../../src/components/Carousel';
import Map from '../../../src/components/Map';
import { useAuth } from '../../../src/context/AuthContext';
import { useAuthSession } from "../../../src/context/AuthProvider";


type JwtPayload = {
  email: string;
  username: string;
  roles: string[];
  // autres champs selon ton token
};
/*
const auth = useAuthSession();

let decoded: JwtPayload = { email: '', username: '', roles: [] };

if (auth.token.current) {
  try {
    decoded = jwtDecode<JwtPayload>(auth.token.current);
  } catch (e) {
    console.error("Erreur decode JWT :", e);
  }
}
*/
const { width } = Dimensions.get('window');

const evenements = [
  {
    id: '1',
    titre: 'Masques traditionnels',
    description: 'Découvrez les masques anciens de la RDC.',
    image: require('../../../assets/images/arts/masque.jpg'),
    typeParticipation: 'inscription',
  },
  {
    id: '2',
    titre: 'Art et culture contemporaine',
    description: 'Une exposition sur les artistes modernes du Congo.',
    image: require('../../../assets/images/arts/peinture.jpg'),
    typeParticipation: 'reservation',
  },
  {
    id: '3',
    titre: 'Sculptures ancestrales',
    description: 'Un voyage à travers le patrimoine sculptural congolais.',
    image: require('../../../assets/images/arts/sculpture.jpg'),
    typeParticipation: 'libre',
  },
];

export default function HomeScreen() {
const token = useAuthSession().token.current || "";
const decoded = jwtDecode<JwtPayload>(token);
  const { signOut } = useAuthSession();
  const { user } = useAuth();
  const auth = useAuthSession();
  const [email, setEmail]  = useState<string | null>(null);

  useEffect(() => {
  if (!auth.token.current) return;

  try {
      const payload = jwtDecode<{ email: string }>(auth.token.current);
      setEmail(payload.email);
    } catch (e) {
      console.error("Erreur decode JWT :", e);
    }
  }, []); // la dépendance ici n’est pas parfaite, mais ok pour le test


  useEffect(() => {
    console.log("Token actuel :", auth.token.current);
  }, []);

  useEffect(() => {
    console.log('👤 Event connecté :', decoded.username);
  }, []);

  
  const handleSubmit = async () => {
    // Logique de soumission du formulaire d'inscription
  };
  const router = useRouter();

  const handleSignOut = () => {
    signOut();            // supprime le token
    router.replace("/login");   // redirige vers login
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 5, backgroundColor: '#fff' }}
    >
 
    <View>
      <Text>Bienvenue {decoded.username ?? "Utilisateur"}</Text>
    </View>

    <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Se déconnecter</Text>
      </TouchableOpacity>
    

      {/* Navigation rapide */}
      <View style={styles.menuRow}>
        {[
          { label: 'Visites', path: '../screens/VisiteScreen' },
        ].map((btn, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => router.push(btn.path)}
            style={styles.menuButton}
          >
            <Text style={{ color: 'black', textAlign: 'center' }}>{btn.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Carousel */}
      <View style={{ width: '100%', height: 300 }}>
        <TouchableOpacity
          onPress={() => router.push('/screens/BilletterieScreen')}
          style={styles.billeterieButton}
        >
          <Text style={{ color: 'black', textAlign: 'center' }}>Billeterie</Text>
        </TouchableOpacity>

        <Carousel
          data={evenements}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ width, height: 300 }}>
              <Image
                source={item.image}
                style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
              />
              <View style={styles.carouselOverlay}>
                <Text style={styles.carouselTitle}>{item.titre}</Text>
                <Text style={styles.carouselDesc}>{item.description}</Text>
              </View>
            </View>
          )}
        />
      </View>

      {/* Événements */}
      <View style={{ padding: 16 }}>
        <Text style={styles.sectionTitle}>Prochains événements</Text>
        {evenements.map((ev) => (
          <View key={ev.id} style={styles.eventCard}>
            <Text style={styles.eventTitle}>{ev.titre}</Text>
            <Text style={styles.eventDesc}>
              {ev.description.length > 100
                ? ev.description.slice(0, 100) + '...'
                : ev.description}
            </Text>
            <Link
              href={{ pathname: '/events/[id]', params: { id: ev.id } }}
              asChild
            >
              <TouchableOpacity
                style={{
                  ...styles.participationButton,
                  backgroundColor:
                    ev.typeParticipation === 'inscription'
                      ? '#007bff'
                      : ev.typeParticipation === 'reservation'
                      ? '#f0ad4e'
                      : 'green',
                }}

              >
                <Text style={{ color: 'white', textAlign: 'center' }}>
                  {ev.typeParticipation === 'inscription'
                    ? "S'inscrire"
                    : ev.typeParticipation === 'reservation'
                    ? 'Réserver'
                    : 'Participation libre'}
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        ))}
      </View>

      {/* Carte Google */}
      <View style={{ backgroundColor: '#eee', padding: 16 }}>
        <Text style={styles.sectionTitle} onPress={handleSubmit}>Informations pratiques</Text>

        <Map/>

        <Text style={{ textAlign: 'center', marginVertical: 6 }}>🕒 Mar – Dim, 9h – 18h</Text>
        <Text style={{ textAlign: 'center', marginVertical: 4 }}>
          🎟️ Adultes 5$, Étudiants 2$, Enfants gratuit, Expatriés 10$
        </Text>

        <TouchableOpacity style={styles.planifierButton}>
          <Text style={{ color: '#fff', textAlign: 'center' }}>Planifier ma visite</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  menuRow: {
    backgroundColor: '#f0f0f0',
    padding: 6,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  menuButton: {
    backgroundColor: 'beige',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
  },
  billeterieButton: {
    width: 120,
    backgroundColor: '#ffb300ff',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
  },
  carouselOverlay: {
    position: 'absolute',
    bottom: 50,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 8,
  },
  carouselTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  carouselDesc: { color: '#ddd', fontSize: 14 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  eventCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  eventTitle: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  eventDesc: { color: '#666', marginBottom: 8 },
  participationButton: { padding: 8, borderRadius: 6 },
  webview: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginVertical: 10,
    overflow: 'hidden',
  },
  planifierButton: {
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
    alignSelf: 'center',
    width: '60%',
  },
  signOutBtn: {
    backgroundColor: "#E74C3C",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  signOutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
