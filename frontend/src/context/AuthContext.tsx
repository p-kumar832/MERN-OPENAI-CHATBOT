import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";


// Define the structure of a user
type User = {
  name: string;
  email: string;
};

type UserAuth = {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<UserAuth | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    
  }, []);

  const login = async (email: string, password: string) => {
    console.log("Login called with", email, password);
    setUser({ name: "Example User", email });
    setIsLoggedIn(true);
  };

  const signup = async (name: string, email: string, password: string) => {
    console.log("Signup called with", name, email, password);
    setUser({ name, email });
    setIsLoggedIn(true);
  };

  const logout = async () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const value: UserAuth = {
    user,
    isLoggedIn,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


export const useAuth=()=> useContext(AuthContext);