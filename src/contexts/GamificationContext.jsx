import React, { useState, useEffect, createContext, useContext } from 'react';
import StreakModal from '../components/gamification/StreakModal.jsx';
import StreakLostModal from '../components/gamification/StreakLostModal.jsx';
import RewardModal from '../components/gamification/RewardModal.jsx';
import LevelUpModal from '../components/gamification/LevelUpModal.jsx';
import { 
  getLevelFromXP, 
  getNextLevel, 
  getLevelProgress, 
  checkAchievements, 
  checkStreakMilestone, 
  getDailyChallenge 
} from '../components/gamification/GamificationUI';

// ============================================
// CONTEXT: Gamification Provider
// ============================================
const GamificationContext = createContext(null);

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within GamificationProvider');
  }
  return context;
};

export const GamificationProvider = ({ children, user, onUpdateUser }) => {
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [showStreakLostModal, setShowStreakLostModal] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [currentReward, setCurrentReward] = useState(null);
  const [newLevelData, setNewLevelData] = useState(null);
  const [previousStreak, setPreviousStreak] = useState(0);

  // Verificar streak ao carregar
  useEffect(() => {
    if (!user) return;
    
    const today = new Date().toDateString();
    const lastPractice = user.lastPracticeDate;
    
    if (!lastPractice) {
      // Primeiro acesso - não mostrar modal
      return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    
    if (lastPractice === today) {
      // Já praticou hoje - não fazer nada
      return;
    }
    
    if (lastPractice === yesterdayStr) {
      // Praticou ontem - streak continua, mostrar modal
      setShowStreakModal(true);
    } else if (user.streak > 0) {
      // Perdeu o streak
      setPreviousStreak(user.streak);
      setShowStreakLostModal(true);
    }
  }, [user?.lastPracticeDate]);

  // Adicionar XP e verificar level up
  const addXP = (amount) => {
    const oldLevel = getLevelFromXP(user.totalXP || 0);
    const newTotalXP = (user.totalXP || 0) + amount;
    const newLevel = getLevelFromXP(newTotalXP);
    
    // Atualizar usuário
    const updates = { totalXP: newTotalXP };
    
    // Verificar level up
    if (newLevel.level > oldLevel.level) {
      updates.level = newLevel.level;
      
      // Preparar rewards do level up
      const rewards = [];
      if (newLevel.reward) {
        if (newLevel.reward.type === 'skip') {
          rewards.push({ icon: '🎫', text: `+${newLevel.reward.amount} Token de Skip` });
          updates.skipTokens = (user.skipTokens || 0) + newLevel.reward.amount;
        }
        if (newLevel.reward.type === 'badge') {
          rewards.push({ icon: '🏆', text: `Badge "${newLevel.title}"` });
        }
        if (newLevel.reward.title) {
          rewards.push({ icon: '👑', text: `Título "${newLevel.reward.title}"` });
        }
      }
      
      setNewLevelData({ ...newLevel, rewards });
      setShowLevelUpModal(true);
    }
    
    onUpdateUser({ ...user, ...updates });
  };

  // Atualizar streak
  const updateStreak = (completed = true) => {
    const today = new Date().toDateString();
    
    if (user.lastPracticeDate === today) {
      // Já praticou hoje
      return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    
    let newStreak = 1;
    if (completed && user.lastPracticeDate === yesterdayStr) {
      newStreak = (user.streak || 0) + 1;
    }
    
    const newMaxStreak = Math.max(user.maxStreak || 0, newStreak);
    
    // Verificar milestone
    const milestone = checkStreakMilestone(newStreak);
    if (milestone) {
      setCurrentReward({
        ...milestone.reward,
        reason: `${newStreak} dias de streak completos!`
      });
      setShowRewardModal(true);
      
      // Aplicar recompensa
      if (milestone.reward.type === 'skip') {
        onUpdateUser({
          ...user,
          streak: newStreak,
          maxStreak: newMaxStreak,
          lastPracticeDate: today,
          skipTokens: (user.skipTokens || 0) + milestone.reward.amount
        });
        return;
      }
    }
    
    onUpdateUser({
      ...user,
      streak: newStreak,
      maxStreak: newMaxStreak,
      lastPracticeDate: today
    });
  };

  // Resetar streak
  const resetStreak = () => {
    onUpdateUser({
      ...user,
      streak: 0,
      lastPracticeDate: null
    });
    setShowStreakLostModal(false);
  };

  // Usar streak freeze
  const useStreakFreeze = () => {
    if ((user.streakFreezes || 0) <= 0) return false;
    
    const today = new Date().toDateString();
    onUpdateUser({
      ...user,
      streakFreezes: user.streakFreezes - 1,
      lastPracticeDate: today
    });
    setShowStreakLostModal(false);
    return true;
  };

  // Verificar e desbloquear conquistas
  const checkAndUnlockAchievements = (updatedUser) => {
    const currentUnlocked = user.unlockedAchievements || [];
    const newUnlocks = checkAchievements(updatedUser, currentUnlocked);
    
    if (newUnlocks.length > 0) {
      // Mostrar primeira nova conquista
      setCurrentReward({
        type: 'badge',
        name: newUnlocks[0].title,
        icon: newUnlocks[0].icon
      });
      setShowRewardModal(true);
      
      // Atualizar lista de conquistas
      onUpdateUser({
        ...updatedUser,
        unlockedAchievements: [...currentUnlocked, ...newUnlocks.map(a => a.id)]
      });
    }
  };

  // Calcular progresso da semana
  const getWeekProgress = () => {
    const today = new Date().getDay();
    const progress = Array(7).fill(false);
    
    // Marcar dias do streak atual
    const streak = user?.streak || 0;
    for (let i = 0; i < Math.min(streak, 7); i++) {
      const dayIndex = (today - i + 7) % 7;
      progress[dayIndex] = true;
    }
    
    return progress;
  };

  const value = {
    // State
    user,
    streak: user?.streak || 0,
    maxStreak: user?.maxStreak || 0,
    totalXP: user?.totalXP || 0,
    level: getLevelFromXP(user?.totalXP || 0),
    levelProgress: getLevelProgress(user?.totalXP || 0),
    weekProgress: getWeekProgress(),
    unlockedAchievements: user?.unlockedAchievements || [],
    dailyChallenge: getDailyChallenge(),
    
    // Actions
    addXP,
    updateStreak,
    resetStreak,
    useStreakFreeze,
    checkAndUnlockAchievements,
    
    // Modals
    showStreakModal: () => setShowStreakModal(true),
    hideStreakModal: () => setShowStreakModal(false),
    showReward: (reward) => {
      setCurrentReward(reward);
      setShowRewardModal(true);
    }
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
      
      {/* Modals */}
      <StreakModal
        isOpen={showStreakModal}
        streak={user?.streak || 0}
        weekProgress={getWeekProgress()}
        onStartPractice={() => {
          setShowStreakModal(false);
          // Navigate to practice (será implementado no componente que usa)
        }}
        onClose={() => setShowStreakModal(false)}
      />
      
      <StreakLostModal
        isOpen={showStreakLostModal}
        previousStreak={previousStreak}
        hasFreeze={(user?.streakFreezes || 0) > 0}
        onUseFreeze={useStreakFreeze}
        onRestart={resetStreak}
        onClose={() => setShowStreakLostModal(false)}
      />
      
      <RewardModal
        isOpen={showRewardModal}
        reward={currentReward}
        onClose={() => {
          setShowRewardModal(false);
          setCurrentReward(null);
        }}
      />
      
      <LevelUpModal
        isOpen={showLevelUpModal}
        newLevel={newLevelData}
        rewards={newLevelData?.rewards}
        onClose={() => {
          setShowLevelUpModal(false);
          setNewLevelData(null);
        }}
      />
    </GamificationContext.Provider>
  );
};

export default GamificationContext;
