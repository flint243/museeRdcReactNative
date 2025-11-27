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
 * Création d'une nouvelle exposition
 */
export const createExposition = async (titre: string, description: string, dateDebut: string, dateFin: string) => {
  try {
    const response = await axios.post(`${API_URL}/exposition`, { titre, description, dateDebut, dateFin });  
    return response.data;
  } catch (error: any) {
    console.error('Erreur création exposition :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Mise à jour d'une exposition existante
 */
export const updateExposition = async (id: number, titre: string, description: string, dateDebut: string, dateFin: string) => {
  try {
    const response = await axios.put(`${API_URL}/exposition/${id}`, { titre, description, dateDebut, dateFin });
    return response.data;
  } catch (error: any) {
    console.error(`Erreur mise à jour exposition ID ${id} :`, error.response?.data || error.message);
    throw error;
    }
}

/**
 * Suppression d'une exposition
 */
export const deleteExposition = async (id: number) => {
  try {
    const response = await axios.delete(`${API_URL}/exposition/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur suppression exposition ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}


/**
 * Récupération des expositions
 */
export const fetchexposition = async () => {
  try {
    const response = await axios.get(`${API_URL}/exposition`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération expositions :', error.response?.data || error.message);
    throw error;
  }
}
/**
 * Récupération d'une exposition par son ID
 */
export const fetchEvenementById = async (id: number) => {
  try {
    const response = await axios.get(`${API_URL}/exposition/${id}`);
    return response.data;
  }
    catch (error: any) {
    console.error(`Erreur récupération exposition ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

