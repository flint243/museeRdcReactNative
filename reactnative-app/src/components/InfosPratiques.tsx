/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function InfosPratiques() {
  return (
    <View style={[styles.section, { paddingHorizontal: 15 }]}>
      <Text style={styles.sectionTitle}>Informations pratiques</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -4.3352565,
          longitude: 15.2984126,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker coordinate={{ latitude: -4.3352565, longitude: 15.2984126 }} title="Musée National RDC" />
      </MapView>
      <View style={styles.infoText}>
        <Text>🕒 Horaires : Mar – Dim, 9h – 18h</Text>
        <Text>🎟️ Tarifs : Adultes 5$, Étudiants 2$, Enfants gratuit, Expatriés 10$</Text>
        <TouchableOpacity style={styles.btnDark}>
          <Text style={styles.btnText}>Planifier ma visite</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  section: { marginVertical: 20 },
  map: { width: '100%', height: 200, borderRadius: 10, marginBottom: 10 },
  infoText: { alignItems: 'center' },
  btnDark: { backgroundColor: '#212529', padding: 10, borderRadius: 5, marginTop: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
