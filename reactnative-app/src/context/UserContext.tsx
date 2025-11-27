/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser } from '../services/auth';
import { getToken } from '../utils/secureStorage';

type User = {
  id: number;
  email: string;
  [key: string]: any;
};

type UserContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  loadUser: () => Promise<void>;
};

const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  loadUser: async () => {},
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const loadUser = async () => {
  try {
    const token = await getToken();
    if (!token) return;
    const data = await getCurrentUser();
    setUser(data);
  } catch (err) {
    console.log('Erreur chargement utilisateur:', err);
  }
};

  useEffect(() => {
    console.log('🔑 Chargement de l’utilisateur...');
  const checkUser = async () => {
    const token = await AsyncStorage.getItem('token');
    console.log('📦 Token trouvé :', token);
  };
  checkUser();
    loadUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loadUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
