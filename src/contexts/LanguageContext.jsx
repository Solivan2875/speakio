import { createContext, useContext, useState, useEffect } from 'react';
import { AVAILABLE_LANGUAGES, INITIAL_LEVELS } from '../components/language/LanguageComponents';
import { migrateUserToMultiLanguage } from '../utils/helpers.jsx';

// ============================================
// CONTEXT
// ============================================
const LanguageContext = createContext(null);

// ============================================
// PROVIDER
// ============================================
export const LanguageProvider = ({ user, onUpdateUser, children }) => {
  const [state, setState] = useState({
    activeProfile: null,
    profiles: {},
    availableLanguages: AVAILABLE_LANGUAGES,
    profilesList: []
  });

  // Atualizar quando o usuário mudar
  useEffect(() => {
    if (!user) {
      setState(prev => ({ ...prev, activeProfile: null, profiles: {}, profilesList: [] }));
      return;
    }

    // Migrar para multi-idioma se necessário
    const migratedUser = migrateUserToMultiLanguage(user, AVAILABLE_LANGUAGES);
    const profiles = migratedUser.languageProfiles || {};
    const profilesList = Object.values(profiles);
    
    setState({
      activeProfile: profiles[migratedUser.activeLanguage] || null,
      profiles,
      profilesList,
      availableLanguages: AVAILABLE_LANGUAGES
    });
  }, [user]);

  // Modais
  const [showAddLanguageModal, setShowAddLanguageModal] = useState(false);
  const [showSetupLanguageModal, setShowSetupLanguageModal] = useState(false);
  const [selectedNewLanguage, setSelectedNewLanguage] = useState(null);

  // Idiomas disponíveis para adicionar
  const availableToAdd = AVAILABLE_LANGUAGES.filter(
    lang => lang.available && !state.profiles[lang.code]
  );

  // ============================================
  // ACTIONS
  // ============================================

  const switchLanguage = (languageCode) => {
    const profile = state.profiles[languageCode];
    
    if (profile) {
      setState(prev => ({ ...prev, activeProfile: profile }));
      onUpdateUser({
        ...user,
        activeLanguage: languageCode
      });
    }
  };

  const addLanguage = (languageCode, initialLevel = 'beginner') => {
    const langInfo = AVAILABLE_LANGUAGES.find(l => l.code === languageCode);
    
    if (!langInfo || state.profiles[languageCode]) return;

    const newProfile = {
      code: languageCode,
      name: langInfo.name,
      nativeName: langInfo.nativeName,
      flag: langInfo.flag,
      isActive: true,
      level: 1,
      totalXP: 0,
      streak: 0,
      maxStreak: 0,
      lastPracticeDate: null,
      skills: {
        vocabulary: 20 + Math.floor(Math.random() * 20),
        fluency: 20 + Math.floor(Math.random() * 20),
        comprehension: 20 + Math.floor(Math.random() * 20)
      },
      stats: {
        conversationCount: 0,
        wordsLearned: 0,
        totalTimeMinutes: 0,
        materialsUsed: 0,
        perfectScores: 0,
        noErrorConversations: 0
      },
      unlockedAchievements: [],
      preferences: {
        correctionMode: 'during',
        voiceEnabled: true,
        difficulty: 'auto'
      }
    };

    const updatedProfiles = {
      ...state.profiles,
      [languageCode]: newProfile
    };

    setState(prev => ({ ...prev, profiles: updatedProfiles }));
    
    onUpdateUser({
      ...user,
      languageProfiles: updatedProfiles
    });
  };

  const removeLanguage = (languageCode) => {
    // Não permitir remover o único idioma
    const profilesCount = Object.keys(state.profiles).length;
    if (profilesCount <= 1) return;

    // Se estiver removendo o idioma ativo, mudar para outro idioma
    const isRemovingActive = languageCode === user?.activeLanguage;
    
    const updatedProfiles = { ...state.profiles };
    delete updatedProfiles[languageCode];

    // Se removeu o ativo, selecionar o primeiro idioma restante como novo ativo
    let newActiveLanguage = user?.activeLanguage;
    if (isRemovingActive) {
      const remainingLanguages = Object.keys(updatedProfiles);
      newActiveLanguage = remainingLanguages[0];
    }

    setState(prev => ({ 
      ...prev, 
      profiles: updatedProfiles,
      activeProfile: updatedProfiles[newActiveLanguage] || null
    }));
    
    onUpdateUser({
      ...user,
      activeLanguage: newActiveLanguage,
      languageProfiles: updatedProfiles
    });
  };

  const updateProfile = (languageCode, updates) => {
    const profile = state.profiles[languageCode];
    if (!profile) return;

    const updatedProfile = { ...profile, ...updates };
    const updatedProfiles = { ...state.profiles, [languageCode]: updatedProfile };

    setState(prev => ({
      ...prev,
      profiles: updatedProfiles,
      activeProfile: languageCode === user?.activeLanguage ? updatedProfile : prev.activeProfile
    }));

    onUpdateUser({
      ...user,
      languageProfiles: updatedProfiles
    });
  };

  const updateActiveProfile = (updates) => {
    if (!user?.activeLanguage) return;
    updateProfile(user.activeLanguage, updates);
  };

  const updateProfileStats = (languageCode, statUpdates) => {
    const profile = state.profiles[languageCode];
    if (!profile) return;

    const updatedStats = {
      ...profile.stats,
      ...statUpdates
    };

    updateProfile(languageCode, { stats: updatedStats });
  };

  const updateActiveProfileStats = (statUpdates) => {
    if (!user?.activeLanguage) return;
    updateProfileStats(user.activeLanguage, statUpdates);
  };

  const addXP = (languageCode, xp) => {
    const profile = state.profiles[languageCode];
    if (!profile || xp <= 0) return;

    const newXP = profile.totalXP + xp;
    
    // Verificar level up
    let newLevel = profile.level;
    for (let level = 10; level >= 1; level--) {
      if (newXP >= [0, 100, 250, 500, 1000, 2000, 4000, 7000, 11000, 16000][level - 1]) {
        newLevel = level;
        break;
      }
    }

    const leveledUp = newLevel > profile.level;

    updateProfile(languageCode, {
      totalXP: newXP,
      level: newLevel,
      ...(leveledUp ? { leveledUp } : {})
    });

    return leveledUp;
  };

  const addXPToActive = (xp) => {
    if (!user?.activeLanguage) return false;
    return addXP(user.activeLanguage, xp);
  };

  const updateStreak = (languageCode) => {
    const profile = state.profiles[languageCode];
    if (!profile) return { streakLost: false, newStreak: 0 };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastPractice = profile.lastPracticeDate ? new Date(profile.lastPracticeDate) : null;
    if (lastPractice) lastPractice.setHours(0, 0, 0, 0);

    const diffDays = lastPractice 
      ? Math.floor((today - lastPractice) / (1000 * 60 * 60 * 24))
      : 999;

    let newStreak = profile.streak;
    let streakLost = false;

    if (diffDays <= 1) {
      // Continua ou inicia streak
      newStreak = diffDays === 0 ? profile.streak : profile.streak + 1;
    } else if (diffDays === 2) {
      // Perda de streak (1 dia de folga)
      newStreak = 1;
      streakLost = true;
    } else {
      // Reset completo
      newStreak = 1;
      streakLost = true;
    }

    const maxStreak = Math.max(profile.maxStreak, newStreak);

    updateProfile(languageCode, {
      streak: newStreak,
      maxStreak,
      lastPracticeDate: Date.now()
    });

    return { streakLost, newStreak };
  };

  const unlockAchievement = (languageCode, achievementId) => {
    const profile = state.profiles[languageCode];
    if (!profile || profile.unlockedAchievements.includes(achievementId)) return false;

    const newAchievements = [...profile.unlockedAchievements, achievementId];
    
    updateProfile(languageCode, {
      unlockedAchievements: newAchievements
    });

    return true;
  };

  const unlockAchievementInActive = (achievementId) => {
    if (!user?.activeLanguage) return false;
    return unlockAchievement(user.activeLanguage, achievementId);
  };

  const updateSkills = (languageCode, skills) => {
    const profile = state.profiles[languageCode];
    if (!profile) return;

    const updatedSkills = {
      vocabulary: Math.min(100, Math.max(0, Math.round((profile.skills.vocabulary + skills.vocabulary) / 2))),
      fluency: Math.min(100, Math.max(0, Math.round((profile.skills.fluency + skills.fluency) / 2))),
      comprehension: Math.min(100, Math.max(0, Math.round((profile.skills.comprehension + skills.comprehension) / 2)))
    };

    updateProfile(languageCode, { skills: updatedSkills });
  };

  const updateActiveSkills = (skills) => {
    if (!user?.activeLanguage) return;
    updateSkills(user.activeLanguage, skills);
  };

  // Funções para modais
  const startAddLanguageFlow = (languageCode) => {
    const langInfo = AVAILABLE_LANGUAGES.find(l => l.code === languageCode);
    setSelectedNewLanguage(langInfo);
    setShowAddLanguageModal(false);
    setShowSetupLanguageModal(true);
  };

  const confirmAddLanguage = (initialLevel) => {
    if (!selectedNewLanguage) return;
    
    addLanguage(selectedNewLanguage.code, initialLevel);
    setShowSetupLanguageModal(false);
    setSelectedNewLanguage(null);
  };

  const cancelAddLanguage = () => {
    setShowSetupLanguageModal(false);
    setSelectedNewLanguage(null);
  };

  // ============================================
  // VALUE
  // ============================================
  const value = {
    ...state,
    availableToAdd,
    
    // Ações de idioma
    switchLanguage,
    addLanguage,
    removeLanguage,
    updateProfile,
    updateActiveProfile,
    updateProfileStats,
    updateActiveProfileStats,
    addXP,
    addXPToActive,
    updateStreak,
    unlockAchievement,
    unlockAchievementInActive,
    updateSkills,
    updateActiveSkills,
    
    // Modais
    showAddLanguageModal: () => setShowAddLanguageModal(true),
    hideAddLanguageModal: () => setShowAddLanguageModal(false),
    startAddLanguageFlow,
    confirmAddLanguage,
    cancelAddLanguage,
    showAddLanguageModalState: showAddLanguageModal,
    showSetupLanguageModalState: showSetupLanguageModal,
    selectedNewLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// ============================================
// HOOK
// ============================================
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage deve ser usado dentro de LanguageProvider');
  }
  return context;
};
