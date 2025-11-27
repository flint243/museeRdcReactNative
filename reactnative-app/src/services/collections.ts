/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
// src/api/collections.ts
import axios from 'axios';
import { Platform } from 'react-native';

// ✅ URL API selon l'émulateur / simulator
 const API_URL = Platform.OS === 'android'
  ? 'http://10.0.2.2:8000/api'
  : 'http://127.0.0.1:8000/api';

   /**
 * Création d'une nouvelle collection
 */
export const createCollection = async (nom: string, description: string) => {
  try {
    const response = await axios.post(`${API_URL}/collections`, { nom, description });  
    return response.data;
  } catch (error: any) {
    console.error('Erreur création collection :', error.response?.data || error.message);
    throw error;
  }
} 

/**
 * Mise à jour d'une collection existante
 */
export const updateCollection = async (id: number, nom: string, description: string) => { 
  try {
    const response = await axios.put(`${API_URL}/collections/${id}`, { nom, description });
    return response.data;
  } catch (error: any) {
    console.error(`Erreur mise à jour collection ID ${id} :`, error.response?.data || error.message);
    throw error;
    }
}

/**
 * Suppression d'une collection
 */
export const deleteCollection = async (id: number) => {
  try {
    const response = await axios.delete(`${API_URL}/collections/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur suppression collection ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}




/**
 * Récupération des collections
 */
export const fetchCollections = async () => {
  try {
    const response = await axios.get(`${API_URL}/collections`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération collections :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Récupération d'une collection par ID
 */
export const fetchCollectionById = async (id: number) => {
  try {
    const response = await axios.get(`${API_URL}/collections/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération collection ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/**
 * Récupération des œuvres d'une collection par ID de collection
 */
export const fetchOeuvresByCollectionId = async (collectionId: number) => {
  try {
    const response = await axios.get(`${API_URL}/collections/${collectionId}/oeuvres`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération œuvres pour collection ID ${collectionId} :`, error.response?.data || error.message);
    throw error;
  }
}

