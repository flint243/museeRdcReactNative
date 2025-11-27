/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import axios from 'axios';
import { Platform } from 'react-native';

// ✅ URL API selon l'émulateur / simulator
 const API_URL = Platform.OS === 'android'
  ? 'http://10.0.2.2:8000/api'
  : 'http://127.0.0.1:8000/api';



/**
 * Inscription à un événement
 */
export const inscrireAevenement = async (nom: string, email: string, telephone: string, evenementId: string) => {
  try {
    const response = await axios.post(`${API_URL}/inscriptions`, { nom, email, telephone, evenementId });  
    return response.data;
  } catch (error: any) {
    console.error('Erreur inscription à l\'événement :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Récupération des inscriptions
 */
export const fetchInscriptions = async () => {
  try {
    const response = await axios.get(`${API_URL}/inscriptions`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération expositions :', error.response?.data || error.message);
    throw error;
  }
}


