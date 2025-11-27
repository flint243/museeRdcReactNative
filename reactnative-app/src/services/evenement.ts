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
 * Création d'un nouvel événement
 */
export const createEvenement = async (
  titre: string,
  description: string,
  date: string,
  lieu: string,
  organisateur: string,
  categorie: string,
  publicCible: string,
  tarif: number,
  inscriptionObligatoire: boolean
) => {
  try {
    const response = await axios.post(`${API_URL}/evenements`, {
      titre,
      description,
      date,
      lieu,
      organisateur,
      categorie,
      publicCible,
      tarif,
      inscriptionObligatoire
    });
    return response.data;
  } catch (error: any) {
    console.error('Erreur création événement :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Mise à jour d'un événement existant
 */
export const updateEvenement = async (
  id: number,
  titre: string,
  description: string,
  date: string,
  lieu: string,
  organisateur: string,
  categorie: string,
  publicCible: string,
  tarif: number,
  inscriptionObligatoire: boolean
) => {
  try {
    const response = await axios.put(`${API_URL}/evenements/${id}`, {
      titre,
      description,
      date,
      lieu,
      organisateur,
      categorie,
      publicCible,
      tarif,
      inscriptionObligatoire
    });
    return response.data;
  } catch (error: any) {
    console.error(`Erreur mise à jour événement ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/**
 * Suppression d'un événement
 */
export const deleteEvenement = async (id: number) => {
  try {
    const response = await axios.delete(`${API_URL}/evenements/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur suppression événement ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/**
 * Récupération des événements
 */
export const fetchEvenements = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements :', error.response?.data || error.message);
    throw error;
  }
}


/**
 * Récupération d'un événement par son ID
 */
export const fetchEvenementById = async (id: number) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événement ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements à venir
 */
export const fetchEvenementsAvenir = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/avenir`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements à venir :', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Récupération des événements passés
 */
export const fetchEvenementsPasses = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/passes`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements passés :', error.response?.data || error.message);
    throw error;
  }
}
/** * Récupération des événements par type
 */
export const fetchEvenementsByType = async (type: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/type/${type}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de type ${type} :`, error.response?.data || error.message);
    throw error;
  }
}
/** * Récupération des événements par date
 */
export const fetchEvenementsByDate = async (date: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/date/${date}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de la date ${date} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par lieu
 */
export const fetchEvenementsByLieu = async (lieu: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/lieu/${lieu}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements du lieu ${lieu} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par organisateur
 */
export const fetchEvenementsByOrganisateur = async (organisateur: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/organisateur/${organisateur}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de l'organisateur ${organisateur} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par catégorie
 */
export const fetchEvenementsByCategorie = async (categorie: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/categorie/${categorie}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de la catégorie ${categorie} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par public cible
 */
export const fetchEvenementsByPublicCible = async (publicCible: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/public/${publicCible}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements pour le public cible ${publicCible} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements gratuits
 */
export const fetchEvenementsGratuits = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/gratuits`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements gratuits :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements payants
 */
export const fetchEvenementsPayants = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/payants`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements payants :', error.response?.data || error.message);
    throw error;
  }
}   

/** * Récupération des événements avec inscription obligatoire
 */
export const fetchEvenementsInscriptionObligatoire = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/inscription-obligatoire`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements avec inscription obligatoire :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements sans inscription
 */
export const fetchEvenementsSansInscription = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/sans-inscription`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements sans inscription :', error.response?.data || error.message);
    throw error;
  }
}   

/** * Récupération des événements en ligne
 */
export const fetchEvenementsEnLigne = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/en-ligne`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements en ligne :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements en présentiel         
 * /
export const fetchEvenementsEnPresentiel = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/en-presentiel`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements en présentiel :', error.response?.data || error.message);
    throw error;
  }
}   

/** * Récupération des événements hybrides
 */
export const fetchEvenementsHybrides = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/hybrides`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements hybrides :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par intervenant
 */
export const fetchEvenementsByIntervenant = async (intervenant: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/intervenant/${intervenant}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de l'intervenant ${intervenant} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par partenaire
 */
export const fetchEvenementsByPartenaire = async (partenaire: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/partenaire/${partenaire}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements du partenaire ${partenaire} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements avec accès PMR
 */
export const fetchEvenementsAccesPMR = async () => {            
    try {
    const response = await axios.get(`${API_URL}/evenements/acces-pmr`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements avec accès PMR :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements avec animation
 */
export const fetchEvenementsAvecAnimation = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/avec-animation`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements avec animation :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements sans animation
 */
export const fetchEvenementsSansAnimation = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/sans-animation`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements sans animation :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération d'une exposition par son ID
 */
export const fetchExpositionById = async (id: number) => {
  try {
    const response = await axios.get(`${API_URL}/expositions/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération exposition ID ${id} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements avec visite guidée
 */
export const fetchEvenementsAvecVisiteGuidee = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/avec-visite-guidee`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements avec visite guidée :', error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements sans visite guidée
 */
export const fetchEvenementsSansVisiteGuidee = async () => {
  try {
    const response = await axios.get(`${API_URL}/evenements/sans-visite-guidee`);
    return response.data;
  } catch (error: any) {
    console.error('Erreur récupération événements sans visite guidée :', error.response?.data || error.message);
    throw error;
  }
}   

/** * Récupération des événements par durée
 */
export const fetchEvenementsByDuree = async (duree: number) => {        
    try {
    const response = await axios.get(`${API_URL}/evenements/duree/${duree}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de durée ${duree} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par fréquence
 */
export const fetchEvenementsByFrequence = async (frequence: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/frequence/${frequence}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements de fréquence ${frequence} :`, error.response?.data || error.message);
    throw error;
  }
}

/** * Récupération des événements par langue
 */
export const fetchEvenementsByLangue = async (langue: string) => {
  try {
    const response = await axios.get(`${API_URL}/evenements/langue/${langue}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erreur récupération événements en langue ${langue} :`, error.response?.data || error.message);
    throw error;
  }
}   

