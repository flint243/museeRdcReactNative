/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuthSession } from "../src/context/AuthProvider";
import { login } from '../src/services/auth';


export default function LoginScreen() {
  const router = useRouter(); // ✅ expo-router
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error] = useState('');
  const [setUserToken] = useState<any>(null);
  const auth = useAuthSession();

  const handleLogin = async () => {
    try {
    const token = await login(email, password);
      auth.signIn(token); // redirection vers /(app)/(tabs)
    } catch (err) {
      Alert.alert("Erreur login", "Email ou mot de passe invalide");
    }
  };
  return (
     <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 5, backgroundColor: '#fff' }}
        >

    <View style={styles.menuTop}>
            {[
              { label: 'Accueil', path: '/' },
              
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

    <View style={styles.menuRow}>
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Mot de passe" secureTextEntry onChangeText={setPassword} />
      {error ? <Text>{error}</Text> : null}
      <Button title="Connexion" onPress={handleLogin} />
    </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  menuRow: {
    padding: 6,
    marginTop: 50,
  },
  menuButton: {
    backgroundColor: 'beige',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
  },
  menuTop: {
    backgroundColor: '#f0f0f0',
    padding: 6,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});