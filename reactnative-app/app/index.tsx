/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useRouter } from 'expo-router';
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Carousel from '../src/components/Carousel';
import Map from '../src/components/Map';
import { useAuth } from '../src/context/AuthContext';
import { useAuthSession } from "../src/context/AuthProvider";


const { width } = Dimensions.get('window');

/*
type JwtPayload = {
  email: string;
  username: string;
  roles: string[];
  // autres champs selon ton token
};
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQG1vbnVzZWFuLmNvbSIsInVzZXJuYW1lIjoiYWRtaW4iLCJyb2xlcyI6WyJST0xFX0FETUlOIl0sImlhdCI6MTY5ODUwOTI3Mn0.W6kYJ3z3Tn1Tt3bXK4j8KX2k7Yk3bX5Z1Zz5F8vX9H3I";

const decoded = jwtDecode<{ username: string; roles: string[] }>(token);
*/

const evenements = [
  {
    id: '1',
    titre: 'Masques traditionnels',
    description: 'Découvrez les masques anciens de la RDC.',
    image: require('../assets/images/arts/masque.jpg'),
    typeParticipation: 'inscription',
  },
  {
    id: '2',
    titre: 'Art et culture contemporaine',
    description: 'Une exposition sur les artistes modernes du Congo.',
    image: require('../assets/images/arts/peinture.jpg'),
    typeParticipation: 'reservation',
  },
  {
    id: '3',
    titre: 'Sculptures ancestrales',
    description: 'Un voyage à travers le patrimoine sculptural congolais.',
    image: require('../assets/images/arts/sculpture.jpg'),
    typeParticipation: 'libre',
  },
];



export default function HomeScreen() {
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
    
    
 /* const mapEmbedUrl =
    'https://www.google.com/maps/place/Musée+National+de+la+République+Démocratique+du+Congo/@-4.3352565,15.2984126,17z ';
*/
  const handleSubmit = async () => {
    // Logique de soumission du formulaire d'inscription
  };
  const router = useRouter();

  return (

    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 5, backgroundColor: '#fff' }}
    >
    

      {/* Navigation rapide */}
      <View style={styles.menuRow}>
        {[
          { label: 'register', path: './register' },
          { label: 'login', path: './login' },
          { label: 'Contact', path: './screens/contact' },
         /* { label: 'login', path: '/login' },*/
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

  {evenements.map((ev) => {
    const isLogged = !!user;

    const handlePress = () => {
      if (!isLogged) {
        router.push("/login");
        return;
      }
      router.push(`/events/${ev.id}`);
    };

    return (
      <View key={ev.id} style={styles.eventCard}>
        <Text style={styles.eventTitle}>{ev.titre}</Text>
        <Text style={styles.eventDesc}>
          {ev.description.length > 100
            ? ev.description.slice(0, 100) + "..."
            : ev.description}
        </Text>

        <TouchableOpacity
          onPress={handlePress}
          disabled={!isLogged}
          style={{
            ...styles.participationButton,
            backgroundColor: !isLogged 
              ? "#9e9e9e"
              : ev.typeParticipation === "inscription"
                ? "#007bff"
                : ev.typeParticipation === "reservation"
                  ? "#f0ad4e"
                  : "green",
            opacity: !isLogged ? 0.6 : 1,
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>
            {!isLogged
              ? ev.typeParticipation === "inscription"
                ? "Connectez-vous pour vous inscrire"
                : ev.typeParticipation === "reservation"
                  ? "Connectez-vous pour réserver"
                  : "Connectez-vous pour participer"
              : ev.typeParticipation}
          </Text>
        </TouchableOpacity>
      </View>
    );
  })}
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
});
