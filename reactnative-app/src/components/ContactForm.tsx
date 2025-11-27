/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { contactPost } from '@/services/contactPost';
import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

export default function ContactForm() {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!prenom || !nom || !email || !message) {
      Alert.alert('Erreur', 'Tous les champs sont obligatoires.');
      return;
    }

    setLoading(true);

    try {
      await contactPost(prenom, nom, email, message);
      Alert.alert('Succès', 'Votre message a été envoyé avec succès.');
      setPrenom('');
      setNom('');
      setEmail('');
      setMessage('');
    } catch (error) {
      Alert.alert('Erreur', "Une erreur s'est produite lors de l'envoi de votre message.");
    } finally {
      setLoading(false);
    } 
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Formulaire de contact</Text>

      <Text style={styles.label}>Prénom :</Text>
      <TextInput
        style={styles.input}
        value={prenom}
        onChangeText={setPrenom}
        placeholder="Entrez votre prénom"
      />

      <Text style={styles.label}>Nom :</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
        placeholder="Entrez votre nom"
      />

      <Text style={styles.label}>Email :</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Entrez votre email"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Message :</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={message}
        onChangeText={setMessage}
        placeholder="Votre message"
        multiline
        numberOfLines={4}
      />

      <Button
        title={loading ? 'Envoi en cours...' : 'Envoyer'}
        onPress={handleSubmit}
        disabled={loading}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    top: 50,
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
