/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { createContext, useContext, useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    try {
      const { data } = await axiosClient.post("/login", { email, password });
      localStorage.setItem("token", data.token);
      const me = await axiosClient.get("/me");
      setUser(me.data);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  useEffect(() => {
    const checkUser = async () => {
      try {
        const me = await axiosClient.get("/me");
        setUser(me.data);
      } catch {
        setUser(null);
      }
    };
    checkUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
