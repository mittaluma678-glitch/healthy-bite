import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEFAULT_USER = {
  id: "usr_101",
  name: "Ananya S.",
  email: "ananya.s@pes.edu",
  phone: "+91 98450 12345",
  campus: "Christ University / PES University, Bengaluru",
  dietPreference: "High-Protein Vegetarian",
  loyaltyPoints: 420,
  streakDays: 14,
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNiQBHkI8L5pz1WwBOkxe5RCqsKylGVnO6uUJmF2hhKeQyZqNeLWKCCoul-mg--b51NNkR_3h-LhBxvn8MvaZ2Td6I2PdFMP45fn3akuwMycHhi4rj1NtEqvBies7QSeBYIrIFO6pxw6BGvfGe0zBwojEHmIFj7sZ86ykx-WjtY2JVQrjCUQoubSIGWvIfClrYURD0QQovrV8oYft-MNaWUH-iZTbkpc1AJG1Fo48L"
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('healthybite_user');
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch (e) {
      return DEFAULT_USER;
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return localStorage.getItem('healthybite_auth_token') ? true : true; // Logged in by default for rich preview
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('healthybite_user', JSON.stringify(user));
    }
  }, [user]);

  const login = (emailOrPhone, password) => {
    const loggedUser = {
      ...DEFAULT_USER,
      email: emailOrPhone.includes('@') ? emailOrPhone : DEFAULT_USER.email,
      phone: !emailOrPhone.includes('@') ? emailOrPhone : DEFAULT_USER.phone
    };
    setUser(loggedUser);
    setIsLoggedIn(true);
    localStorage.setItem('healthybite_auth_token', 'jwt_mock_token_123');
    return { success: true };
  };

  const signup = (userData) => {
    const newUser = {
      ...DEFAULT_USER,
      ...userData,
      loyaltyPoints: 100 // Welcome bonus
    };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('healthybite_auth_token', 'jwt_mock_token_123');
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('healthybite_auth_token');
    localStorage.removeItem('healthybite_user');
  };

  const updateProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn,
      login,
      signup,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
