import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string, phone: string) => Promise<void>;
  updateProfile: (profileData: Partial<User>, addressType?: string) => void;
  getAllUsers: () => User[];
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [allUsers, setAllUsers] = useState<User[]>([]);

  useEffect(() => {
    // Restore session from localStorage on mount
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error restoring session:', error);
      localStorage.removeItem('user');
    }
    setIsLoading(false);
  }, []);

  // Load all users from database
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const users = await api.getUsers();
        setAllUsers(users);
      } catch (error) {
        console.error('Failed to load users:', error);
      }
    };
    loadUsers();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await api.login(email, password);
      
      if (response.success && response.user) {
        setUser(response.user);
        localStorage.setItem('user', JSON.stringify(response.user));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Lỗi đăng nhập:', error);
      return false;
    }
  };

  const register = async (email: string, password: string, name: string, phone?: string): Promise<boolean> => {
    try {
      const response = await api.register({ email, password, name, phone });
      
      if (response.success && response.user) {
        setUser(response.user);
        localStorage.setItem('user', JSON.stringify(response.user));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Lỗi đăng ký:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (profileData: Partial<User>, addressType?: string) => {
    if (user) {
      const updatedUser: User = {
        ...user,
        ...profileData,
        updatedAt: new Date().toISOString(),
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));

      // Nếu có cập nhật địa chỉ, đồng bộ về DB (DiaChi) với loại địa chỉ được truyền vào hoặc mặc định "Địa chỉ nhà"
      if (typeof profileData.address === 'string' && profileData.address.trim()) {
        const finalAddressType = addressType || 'Địa chỉ nhà';
        api.updateUserAddress(user.id, { address: profileData.address, addressType: finalAddressType })
          .then(() => {
            console.log(`Đã đồng bộ địa chỉ với database (${finalAddressType}).`);
          })
          .catch((err) => {
            console.error('Lỗi khi đồng bộ địa chỉ:', err);
          });
      }
    }
  };

  const getAllUsers = (): User[] => {
    return allUsers;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateProfile, getAllUsers, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};