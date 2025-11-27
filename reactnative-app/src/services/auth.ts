/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
// services/auth.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';

// ✅ URL API selon l'émulateur / simulator
const API_URL = Platform.OS === 'android'
  ? 'http://10.0.2.2:8000/api'
  : 'http://127.0.0.1:8000/api';

/**
 * Inscription utilisateur
 */
export const register = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/register`, { email, password });
    return response.data;
  } catch (error: any) {
    console.error('Erreur inscription :', JSON.stringify(error));
    throw error;
  }
};
 

/**
 * Connexion utilisateur (JWT)
 */

export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post("http://10.0.2.2:8000/api/login", {
      email,
      password,
    }, {
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
    });

    const token = response.data.token;
    if (!token) throw new Error("Aucun token reçu depuis le serveur");

    // Stockage local
    await AsyncStorage.setItem("@token", token);

    return token;
  } catch (error: any) {
    console.error("Erreur login :", error.response?.data || error.message);
    throw error;
  }
};


/**
 * Récupérer l'utilisateur connecté
 */
export const getCurrentUser = async () => {
  const token = await AsyncStorage.getItem('token');
  if (!token) throw new Error('Token manquant');

  try {
    const response = await axios.get(`${API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error('Erreur getCurrentUser :', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Déconnexion
 */
export const logout = async () => {
  await AsyncStorage.removeItem('token');
};

/**
 * Vérifier si l'utilisateur est connecté
 */
export const isLoggedIn = async () => {
  const token = await AsyncStorage.getItem('token');
  return !!token;
};

/**
 * Optionnel : récupérer le token directement
 */
export const getToken = async () => {
  return await AsyncStorage.getItem('token');
};
