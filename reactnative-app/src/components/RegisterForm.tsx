/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import PasswordInput from './PasswordInput';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
  Alert.alert('Erreur', 'Tous les champs sont obligatoires.');
  return;
}

    setLoading(true);

    try {
      const response = await fetch('http://10.0.2.2:8000/api/inscriptions', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur serveur');
      }

      Alert.alert('Succès', data.message);
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error(error);
      Alert.alert('Erreur', 'Impossible d’envoyer l\'inscription.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Formulaire d&apos;inscription</Text>

      <Text style={styles.label}>Email :</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Entrez votre email"
        keyboardType="email-address"
      />

      <PasswordInput value={password} onChangeText={setPassword} />

      <Button
        title={loading ? 'Inscription en cours...' : 'Envoyer'}
        onPress={handleSubmit}
        disabled={loading}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
});
