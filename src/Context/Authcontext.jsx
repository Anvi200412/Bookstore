import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Initialize user from localStorage
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const login = (userData) => {
    setUser(userData); // update context
    localStorage.setItem("currentUser", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null); // clear context
    localStorage.removeItem("currentUser");
  };

  // Sync context if localStorage changes (e.g., multi-tab)
  useEffect(() => {
    const handleStorage = () => {
      setUser(JSON.parse(localStorage.getItem("currentUser")) || null);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}