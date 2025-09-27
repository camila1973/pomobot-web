// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { authenticateUser, registerUser } from '../data/mockData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verificar si hay usuario guardado en localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('pomobot_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Función de login
  const login = async (email, password) => {
    try {
      const authenticatedUser = authenticateUser(email, password);
      
      if (authenticatedUser) {
        setUser(authenticatedUser);
        localStorage.setItem('pomobot_user', JSON.stringify(authenticatedUser));
        return { success: true };
      } else {
        return { 
          success: false, 
          error: 'Email o contraseña incorrectos' 
        };
      }
    } catch (error) {
      return { 
        success: false, 
        error: 'Error al iniciar sesión' 
      };
    }
  };

  // Función de registro
  const register = async (userData) => {
    try {
      // Verificar si el email ya existe
      const existingUser = authenticateUser(userData.email, '');
      if (existingUser) {
        return {
          success: false,
          error: 'Este email ya está registrado'
        };
      }

      const newUser = registerUser(userData);
      setUser(newUser);
      localStorage.setItem('pomobot_user', JSON.stringify(newUser));
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: 'Error al crear la cuenta'
      };
    }
  };

  // Función de logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('pomobot_user');
  };

  // Función para actualizar usuario
  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('pomobot_user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};