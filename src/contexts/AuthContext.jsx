import { createContext, useContext, useState, useEffect } from 'react';

// ============================================
// CONTEXT
// ============================================
const AuthContext = createContext(null);

// ============================================
// CREDENCIAIS (Em produção, viria do backend)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'Speakio2026!'
};

// ============================================
// PROVIDER
// ============================================
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se já autenticado no localStorage
    const savedAuth = localStorage.getItem('speakio_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    } else {
      // Não autenticado, mostrar modal de login
      setShowLoginModal(true);
    }
    setIsLoading(false);
  }, []);

  const login = (username, password) => {
    setLoginError('');
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      localStorage.setItem('speakio_auth', 'true');
    } else {
      setLoginError('Usuário ou senha incorretos');
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setShowLoginModal(true);
    localStorage.removeItem('speakio_auth');
  };

  const value = {
    isAuthenticated,
    showLoginModal,
    loginError,
    isLoading,
    login,
    logout,
    setShowLoginModal,
    requireAuth: () => {
      if (!isAuthenticated) {
        setShowLoginModal(true);
      }
      return isAuthenticated;
    }
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ============================================
// HOOK
// ============================================
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};
