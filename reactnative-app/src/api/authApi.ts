/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { getToken } from '../utils/secureStorage';
import api from './axiosInstance';

const API_URL = 'http://10.0.2.2:8000/api';

// ✅ Inscription (register)
export const register = async (email: string, password: string) => {
  const resp = await api.post(`${API_URL}/register`, { email, password });
  return resp.data;
};

// ✅ Connexion (login)
export const login = async (email: string, password: string) => {
  const resp = await api.post(`${API_URL}/login_check`, {
    username: email, // Symfony utilise souvent "username" même si c’est un email
    password,
  });
  const token = resp.data.token;
  if (!token) throw new Error('Aucun token reçu du serveur');
  // Définir le header par défaut pour les requêtes futures
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  return { token };
};

// ✅ Récupérer le profil utilisateur (protégé)
export const getProfile = async () => {
  const resp = await api.get(`${API_URL}/profile`);
  return resp.data;
};

// ✅ Récupérer l’utilisateur courant (route Symfony protégée /api/me)
export async function getCurrentUser() {
  const token = await getToken();
  if (!token) throw new Error('Aucun token trouvé dans le stockage sécurisé');

  // Ajouter le header manuellement si pas déjà présent
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

  const response = await api.get(`${API_URL}/me`);
  return response.data;
}
