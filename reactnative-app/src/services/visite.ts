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
 * Récupération des visites
 */
export const fetchVisites = async () => {
  try {
    const response = await axios.get(`${API_URL}/visites`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération visites :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Récupération d'une visite par son ID
 */
export const fetchVisiteById = async (id: number) => {
  try {
    const response = await axios.get(`${API_URL}/visites/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération visite ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Création d'une nouvelle visite
 */
export const createVisite = async (date: string, heure: string, nombrePersonnes: number) => {
  try {
    const response = await axios.post(`${API_URL}/visites`, { date, heure, nombrePersonnes });
    return response.data;
  } catch (error: any) {
    console.error('Erreur création visite :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Mise à jour d'une visite existante
 */
export const updateVisite = async (id: number, date: string, heure: string, nombrePersonnes: number) => {
  try {
    const response = await axios.put(`${API_URL}/visites/${id}`, { date, heure, nombrePersonnes });
    return response.data;
  } catch (error: any) {
    console.error(`Erreur mise à jour visite ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/**
 * Suppression d'une visite
 */
export const deleteVisite = async (id: number) => {
  try {
    const response = await axios.delete(`${API_URL}/visites/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur suppression visite ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

