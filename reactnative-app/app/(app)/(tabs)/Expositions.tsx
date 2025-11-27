/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchExpositions } from '../../../src/api/api';


export default function ExpositionScreen() {
  const router = useRouter();

  const [exposition, setExpositions] = useState([]);
  
    useEffect(() => {
      fetchExpositions().then(setExpositions);
    }, []);
  
    const addExposition = async (newItem) => {
      await axios.post('http://10.0.2.2:8000/api/Expositions', newItem);
      // recharge la liste
    };
  
    const updateExposition = async (id, data) => {
      await axios.put(`http://10.0.2.2:8000/api/Expositions/${id}`, data);
    };
  
    const deleteExposition = async (id) => {
      await axios.delete(`http://10.0.2.2:8000/api/Expositions/${id}`);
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


    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Écran Exposition</Text>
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