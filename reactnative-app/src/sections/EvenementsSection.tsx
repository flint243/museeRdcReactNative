/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import EvenementCard from '../components/EvenementCard';

type Props = {
  evenements: any[];
  onPress: (id: string) => void;
};

export default function EvenementsSection({ evenements, onPress }: Props) {
  return (
    <View style={{ marginVertical: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>Prochains événements</Text>
      {evenements.length > 0 ? (
        <FlatList
          data={evenements}
          renderItem={({ item }) => <EvenementCard evenement={item} onPress={onPress} />}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
      ) : (
        <Text style={{ textAlign: 'center', marginTop: 10 }}>Aucun événement prévu.</Text>
      )}
    </View>
  );
}
