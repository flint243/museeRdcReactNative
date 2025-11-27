/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { jwtDecode } from "jwt-decode";
import {
  createContext,
  MutableRefObject,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const AuthContext = createContext<{
  token: MutableRefObject<string | null>;
  username: string | null;  // 👈 ICI
  isLoading: boolean;
  signIn: (token: string) => void;
  signOut: () => void;
}>({
  token: { current: null },
  username: null,
  isLoading: true,
  signIn: () => {},
  signOut: () => {},
});

export function useAuthSession() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const tokenRef = useRef<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const storedToken = await AsyncStorage.getItem("@token");

      tokenRef.current = storedToken || null;

      if (storedToken) {
        const payload = jwtDecode<{ username: string }>(storedToken);
        setUsername(payload.username); // 👈 récupère le username
      }

      setIsLoading(false);
    })();
  }, []);

  const signIn = useCallback(async (token: string) => {
    await AsyncStorage.setItem("@token", token);
    tokenRef.current = token;

    const payload = jwtDecode<{ username: string }>(token);
    setUsername(payload.username); // 👈 met à jour le username

    router.replace("/(app)/(tabs)");
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem("@token");

    tokenRef.current = null;
    setUsername(null);  // 👈 vide l’utilisateur proprement

    router.replace("/login");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token: tokenRef,
        username,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
