import { createContext, useContext, useState, useEffect } from 'react';

// ============================================
// CONTEXT
// ============================================
const AppContext = createContext(null);

// ============================================
// PROVIDER
// ============================================
export const AppProvider = ({ children }) => {
  const [state, setState] = useState({
    user: null,
    currentScreen: 'welcome',
    currentMaterial: null,
    exerciseResults: null,
    chatData: null,
    selectedProfileCode: null
  });

  // Carregar usuário do localStorage ao montar
  useEffect(() => {
    const savedUser = localStorage.getItem('speakio_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setState(prev => ({ ...prev, user: parsedUser, currentScreen: 'dashboard' }));
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
      }
    }
  }, []);

  // ============================================
  // ACTIONS
  // ============================================

  const navigateTo = (screen) => {
    setState(prev => ({ ...prev, currentScreen: screen }));
  };

  const updateUser = (updatedUser) => {
    setState(prev => ({ ...prev, user: updatedUser }));
    
    // Persistir no localStorage
    try {
      localStorage.setItem('speakio_user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
  };

  const logout = () => {
    localStorage.removeItem('speakio_user');
    setState({
      user: null,
      currentScreen: 'welcome',
      currentMaterial: null,
      exerciseResults: null,
      chatData: null,
      selectedProfileCode: null
    });
  };

  const setCurrentMaterial = (material) => {
    setState(prev => ({ ...prev, currentMaterial: material }));
  };

  const setExerciseResults = (results) => {
    setState(prev => ({ ...prev, exerciseResults: results }));
  };

  const setChatData = (data) => {
    setState(prev => ({ ...prev, chatData: data }));
  };

  const setSelectedProfileCode = (code) => {
    setState(prev => ({ ...prev, selectedProfileCode: code }));
  };

  const resetSessionData = () => {
    setState(prev => ({
      ...prev,
      currentMaterial: null,
      exerciseResults: null,
      chatData: null,
      selectedProfileCode: null
    }));
  };

  // ============================================
  // VALUE
  // ============================================
  const value = {
    ...state,
    navigateTo,
    updateUser,
    logout,
    setCurrentMaterial,
    setExerciseResults,
    setChatData,
    setSelectedProfileCode,
    resetSessionData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// ============================================
// HOOK
// ============================================
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de AppProvider');
  }
  return context;
};

export default AppContext;
