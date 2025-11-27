/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { register } from '../src/services/auth';


export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    setLoading(true);
    try {
      await register(email, password);
      // after register we call login automatically in this example
    } catch (err: any) {
      console.error(err);
      Alert.alert('Erreur', err.response?.data?.message || err.message || 'Impossible de créer le compte');
    } finally {
      setLoading(false);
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
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />
      <Button title={loading ? "Création..." : "Créer un compte"} onPress={handleRegister} disabled={loading} />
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
    marginTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});