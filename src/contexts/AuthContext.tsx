import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, LoginDto, CreateUserDto, ApiResponse } from '@/types';
import { apiService } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (credentials: LoginDto) => Promise<ApiResponse<User>>;
  register: (userData: CreateUserDto) => Promise<ApiResponse<User>>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.get<User>('/auth/me');
      if (response.status === 'success' && response.data) {
        setUser(response.data);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (credentials: LoginDto): Promise<ApiResponse<User>> => {
    const response = await apiService.post<User>('/auth/login', credentials);
    if (response.status === 'success' && response.data) {
      setUser(response.data);
    }
    return response;
  };

  const register = async (userData: CreateUserDto): Promise<ApiResponse<User>> => {
    const response = await apiService.post<User>('/users', userData);
    return response;
  };

  const logout = async () => {
    await apiService.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
