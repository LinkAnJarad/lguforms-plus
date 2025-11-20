import React, { createContext, useState, useContext, ReactNode } from 'react';

type Role = 'resident' | 'admin' | null;

interface AuthContextType {
  role: Role;
  login: (userRole: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>(() => {
    return sessionStorage.getItem('userRole') as Role | null;
  });

  const login = (userRole: Role) => {
    setRole(userRole);
    if (userRole) {
      sessionStorage.setItem('userRole', userRole);
    } else {
      sessionStorage.removeItem('userRole');
    }
  };

  const logout = () => {
    setRole(null);
    sessionStorage.removeItem('userRole');
  };

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
