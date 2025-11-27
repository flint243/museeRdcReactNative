/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
const API_URL = "http://10.0.2.2:8000/api"; 
// ⚠️ 10.0.2.2 = localhost quand tu es sur Android Emulator
// Sur iOS Simulator tu peux utiliser http://localhost:8000

export async function fetchEvenements() {
  try {
    const response = await fetch(`${API_URL}/evenements`);
    return await response.json();
  } catch (error) {
    console.error("Erreur API (evenements):", error);
    return [];
  }
}
