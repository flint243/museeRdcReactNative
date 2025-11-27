/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import axios from 'axios';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
//import { fetchEvenements } from '../../../src/api/api';
import EventCard from '../../../src/components/EvenementCard';

export default function EvenementScreen() {
  const [evenements, setEvenements] = useState([]);
  

  useEffect(() => {
    axios.get('http://10.0.2.2:8000/api/Evenements')
      .then(res => setEvenements(res.data['hydra:member']))
      .catch(err => console.error(err));
  }, []);

  const addEvenement = async (newItem) => {
    await axios.post('http://10.0.2.2:8000/api/Evenements', newItem);
    // recharge la liste
  };

  const updateEvenement = async (id, data) => {
    await axios.put(`http://10.0.2.2:8000/api/Evenements/${id}`, data);
  };

  const deleteEvenement = async (id) => {
    await axios.delete(`http://10.0.2.2:8000/api/Evenements/${id}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des événements</Text>
      <FlatList
        data={evenements}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <EventCard event={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});
