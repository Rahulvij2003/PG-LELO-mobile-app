import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import API from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  _id: string;
  firebaseUid: string;
  phone: string;
  firstName: string;
  lastName: string;
}

interface SignupData {
  firstName: string;
  lastName: string;
  firebaseToken: string;
  phone: string;
}

interface UserContextType {
  user: User | null;
  signup: (data: SignupData) => Promise<{ success: boolean; message?: string }>;
  login: (firebaseToken: string) => Promise<{ success: boolean; message?: string }>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const restoreSession = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('authToken');
      const storedUser = await AsyncStorage.getItem('authUser');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } finally {
      setLoading(false);
    }
  };

  restoreSession();
}, []);


  const signup = async (data: SignupData) => {
    try {
      const response = await API.post(
        '/api/auth/register',
        {
            firstName: data.firstName,
            lastName: data.lastName,
        },
        {
            headers: {
            Authorization: `Bearer ${data.firebaseToken}`,
            },
        }
        );

      const backendToken = response.data.accessToken;


        await AsyncStorage.setItem('authToken', backendToken);
        await AsyncStorage.setItem('authUser', JSON.stringify(response.data.user));

        setToken(backendToken);
        setUser(response.data.user);
      return { success: true };
    } catch (err: any) {
      return { success: false, message: err.response?.data?.message || 'Signup failed' };
    }
  };

  const login = async (firebaseToken: string) => {
    try {
        const response = await API.post(
        '/api/auth/login',
        {},
        {
            headers: {
            Authorization: `Bearer ${firebaseToken}`,
            },
        }
        );

        const backendToken = response.data.accessToken;

        await AsyncStorage.setItem('authToken', backendToken);
        await AsyncStorage.setItem('authUser', JSON.stringify(response.data.user));

        setToken(backendToken);
        setUser(response.data.user);

        return { success: true };
    } catch (err: any) {
        return {
        success: false,
        message: err.response?.data?.message || 'Login failed',
        };
    }
    };

  return (
    <UserContext.Provider value={{ user, signup, login }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};
