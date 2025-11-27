/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React, { createContext, useContext, useEffect, useState } from 'react';
import * as authApi from '../services/auth';
import { getCurrentUser } from '../services/auth';
import { getToken, removeToken, saveToken } from '../utils/secureStorage';

type User = {
  id: number;
  email: string;
  [key: string]: any;
};

interface AuthContextType {
  user: User | null;
  userToken: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  reloadUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * 🔁 Recharge les informations utilisateur depuis l’API
   */
  const reloadUser = async () => {
  try {
    const token = await getToken();
    console.log('🔍 reloadUser() - token:', token);
    if (!token) return;

    const currentUser = await getCurrentUser();
    console.log('📦 getCurrentUser() a renvoyé :', currentUser);
    setUser(currentUser);
  } catch (err) {
    console.log('Erreur lors du chargement utilisateur:', err);
  }
};


  /**
   * 🔐 Au démarrage : vérifie s’il existe un token en local
   */
  useEffect(() => {
    (async () => {
      console.log('🔑 Vérification du token...');
      const token = await getToken();
      console.log('📦 Token trouvé :', token);

      if (token) {
        setUserToken(token);
        await reloadUser();
      }

      setIsLoading(false);
    })();
  }, []);
  

  /**
   * 🔓 Connexion utilisateur
   */
  const login = async (email: string, password: string) => {
    try {
      const data = await (authApi as any).login(email, password);
      const token = data.token;
      if (!token) throw new Error('Aucun token reçu du serveur.');

      await saveToken(token);
      setUserToken(token);
      await reloadUser();

      console.log('✅ Connexion réussie');
    } catch (err) {
      console.error('❌ Erreur de connexion:', err);
      throw err;
    }
  };

  /**
   * 🆕 Inscription utilisateur
   */
  const register = async (email: string, password: string) => {
    try {
      await (authApi as any).register(email, password);
      await login(email, password); // connexion auto après inscription
    } catch (err) {
      console.error('❌ Erreur d’inscription:', err);
      throw err;
    }
  };

  /**
   * 🚪 Déconnexion
   */
  const logout = async () => {
    try {
      await removeToken();
      setUserToken(null);
      setUser(null);
      console.log('👋 Déconnexion réussie');
    } catch (err) {
      console.error('❌ Erreur de déconnexion:', err);
    }
  };

  return (
    <AuthContext.Provider
  value={{
    token: tokenRef,
    email,
    isLoading,
    signIn,
    signOut,
    user,        // si tu veux exposer user
    userToken,   // idem
    login,       // idem
    register,    // idem
    logout,      // idem
    reloadUser,  // idem
  }}
>
  {children}
</AuthContext.Provider>

  );
};

/**
 * ✅ Hook personnalisé pour consommer le contexte
 */
export const useAuth = () => useContext(AuthContext);
