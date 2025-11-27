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
 * Inscription utilisateur
 */
export const contactPost = async (prenom: string, nom: string, email: string, message:string) => {
  try {
    const response = await axios.post(`${API_URL}/contacts`, { prenom, nom, email, message });
    return response.data;
  } catch (error: any) {
    console.error('Erreur contact :', error.response?.data || error.message);
    throw error;
  }
}

