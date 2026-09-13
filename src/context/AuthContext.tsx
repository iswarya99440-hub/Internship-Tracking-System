import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { INITIAL_USERS } from '../data/mockData';

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => boolean;
  logout: () => void;
  register: (data: { firstName: string; lastName: string; email: string; phone: string; role: UserRole }) => boolean;
  updateProfile: (updatedData: Partial<User>) => void;
  allUsers: User[];
  addUser: (user: User) => void;
  updateUserStatus: (userId: string, status: User['status']) => void;
  deleteUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'interntrack_auth_user';
const USERS_STORAGE_KEY = 'interntrack_all_users';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(USERS_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored users', e);
      }
    }
    return INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored user', e);
      }
    }
    // Default: not logged in so the application starts on the landing page or login page!
    return null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(allUsers));
  }, [allUsers]);

  const login = (email: string, role?: UserRole): boolean => {
    // Find matching user by email or fallback to role match
    let found = allUsers.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!found && role) {
      found = allUsers.find((u) => u.role === role);
    }

    if (!found) {
      // Default to student if demoing with arbitrary email
      found = allUsers[0];
    }

    const updatedUser: User = {
      ...found,
      lastLogin: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };

    setCurrentUser(updatedUser);
    return true;
  };

  const register = (data: { firstName: string; lastName: string; email: string; phone: string; role: UserRole }): boolean => {
    const newUser: User = {
      id: `u_${Date.now()}`,
      username: data.email.split('@')[0],
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      role: data.role,
      status: 'ACTIVE',
      institutionEmailVerified: true,
      dateJoined: new Date().toISOString().slice(0, 10),
      lastLogin: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };

    setAllUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedData };
    setCurrentUser(updated);
    setAllUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  };

  const addUser = (newUser: User) => {
    setAllUsers((prev) => [newUser, ...prev]);
  };

  const updateUserStatus = (userId: string, status: User['status']) => {
    setAllUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status } : u))
    );
    if (currentUser?.id === userId) {
      setCurrentUser((prev) => (prev ? { ...prev, status } : null));
    }
  };

  const deleteUser = (userId: string) => {
    setAllUsers((prev) => prev.filter((u) => u.id !== userId));
    if (currentUser?.id === userId) {
      logout();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        login,
        logout,
        register,
        updateProfile,
        allUsers,
        addUser,
        updateUserStatus,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
