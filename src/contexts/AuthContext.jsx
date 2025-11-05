// src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext } from "react";
import { ToastContext } from "./ToastContext";
import { LoadingContext } from "./LoadingContext";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const { notify } = useContext(ToastContext);
  const { setLoading } = useContext(LoadingContext);

  const login = async (username, password) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1000)); // fake API delay
    setLoading(false);

    if (username === "admin" && password === "12QRydhueaidy#34") {
      setUser({ username });
      notify("Login successful!", "success");
      return true;
    } else {
      notify("Invalid credentials!", "error");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    notify("Logged out successfully!", "info");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
