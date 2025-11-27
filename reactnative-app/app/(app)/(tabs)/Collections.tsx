/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */

import axios from 'axios';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';


export default function CollectionsScreen() {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    axios.get('http://10.0.2.2:8000/api/collections')
      .then(res => setCollections(res.data['hydra:member']))
      .catch(err => console.error(err));
  }, []);

  const addCollection = async (newItem) => {
    await axios.post('http://10.0.2.2:8000/api/collections', newItem);
    // recharge la liste
  };

  const updateCollection = async (id, data) => {
    await axios.put(`http://10.0.2.2:8000/api/collections/${id}`, data);
  };

  const deleteCollection = async (id) => {
    await axios.delete(`http://10.0.2.2:8000/api/collections/${id}`);
  };

  return (
    <>
      {collections.map(c => (
        <Text key={c.id}>{c.name}</Text>
      ))}
    </>
  );
}
