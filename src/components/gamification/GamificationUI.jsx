import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Trophy, 
  Zap, 
  Clock, 
  Check, 
  Lock, 
  ChevronLeft,
  Flame,
  Gift,
  ChevronRight,
  BookOpen,
  MessageCircle,
  Brain
} from 'lucide-react';

// ============================================
// CONSTANTES DE GAMIFICAÇÃO
// ============================================

// Sistema de Níveis
export const LEVELS = [
  { level: 1, title: 'Iniciante', xpRequired: 0, reward: null },
  { level: 2, title: 'Aprendiz', xpRequired: 100, reward: { type: 'skip', amount: 1 } },
  { level: 3, title: 'Estudante', xpRequired: 250, reward: { type: 'badge', id: 'student' } },
  { level: 4, title: 'Praticante', xpRequired: 450, reward: { type: 'skip', amount: 1 } },
  { level: 5, title: 'Conversador', xpRequired: 700, reward: { type: 'badge', id: 'conversador' } },
  { level: 6, title: 'Fluente Iniciante', xpRequired: 1000, reward: { type: 'skip', amount: 1 } },
  { level: 7, title: 'Fluente', xpRequired: 1400, reward: { type: 'badge', id: 'fluente' } },
  { level: 8, title: 'Avançado', xpRequired: 1900, reward: { type: 'skip', amount: 2 } },
  { level: 9, title: 'Expert', xpRequired: 2500, reward: { type: 'badge', id: 'expert' } },
  { level: 10, title: 'Mestre', xpRequired: 3200, reward: { type: 'skip', amount: 3, title: 'Mestre do Idioma' } }
];

// Milestones de Streak
export const STREAK_MILESTONES = [
  { days: 3, reward: { type: 'badge', id: 'streak_3' } },
  { days: 7, reward: { type: 'skip', amount: 1 } },
  { days: 14, reward: { type: 'badge', id: 'streak_14' } },
  { days: 30, reward: { type: 'skip', amount: 2 } },
  { days: 50, reward: { type: 'badge', id: 'streak_50' } },
  { days: 100, reward: { type: 'title', id: 'legendary' } }
];

// Lista de Conquistas
export const ACHIEVEMENTS = [
  // Conversas
  { id: 'conv_1', category: 'conversation', title: 'Primeira Conversa', description: 'Complete sua primeira conversa', icon: '🎯', condition: (u) => u.conversationCount >= 1 },
  { id: 'conv_5', category: 'conversation', title: 'Conversador', description: 'Complete 5 conversas', icon: '💬', condition: (u) => u.conversationCount >= 5 },
  { id: 'conv_10', category: 'conversation', title: 'Tagarela', description: 'Complete 10 conversas', icon: '🗣️', condition: (u) => u.conversationCount >= 10 },
  { id: 'conv_25', category: 'conversation', title: 'Comunicador', description: 'Complete 25 conversas', icon: '📢', condition: (u) => u.conversationCount >= 25 },
  { id: 'conv_50', category: 'conversation', title: 'Falante Nato', description: 'Complete 50 conversas', icon: '🎤', condition: (u) => u.conversationCount >= 50 },
  
  // Streak
  { id: 'streak_3', category: 'streak', title: 'Consistente', description: '3 dias seguidos', icon: '🔥', condition: (u) => u.maxStreak >= 3 },
  { id: 'streak_7', category: 'streak', title: 'Semana Perfeita', description: '7 dias seguidos', icon: '📅', condition: (u) => u.maxStreak >= 7 },
  { id: 'streak_14', category: 'streak', title: 'Duas Semanas', description: '14 dias seguidos', icon: '🗓️', condition: (u) => u.maxStreak >= 14 },
  { id: 'streak_30', category: 'streak', title: 'Mês de Fogo', description: '30 dias seguidos', icon: '🏆', condition: (u) => u.maxStreak >= 30 },
  { id: 'streak_100', category: 'streak', title: 'Lendário', description: '100 dias seguidos', icon: '👑', condition: (u) => u.maxStreak >= 100 },
  
  // Desempenho
  { id: 'perf_perfect', category: 'performance', title: 'Perfeição', description: 'Nota 100 em uma conversa', icon: '💯', condition: (u) => u.perfectScores >= 1 },
  { id: 'perf_no_error', category: 'performance', title: 'Sem Erros', description: 'Conversa sem correções', icon: '✨', condition: (u) => u.noErrorConversations >= 1 },
  { id: 'perf_5_perfect', category: 'performance', title: 'Consistência', description: '5 conversas nota 100', icon: '🌟', condition: (u) => u.perfectScores >= 5 },
  
  // Níveis
  { id: 'level_5', category: 'level', title: 'Conversador', description: 'Alcance o nível 5', icon: '⭐', condition: (u) => u.level >= 5 },
  { id: 'level_10', category: 'level', title: 'Mestre', description: 'Alcance o nível 10', icon: '👑', condition: (u) => u.level >= 10 }
];

// Desafios Diários
export const DAILY_CHALLENGES = [
  { id: 'perfect_conv', title: 'Conversação Perfeita', description: 'Complete uma conversa sem nenhuma correção', xpReward: 50 },
  { id: 'long_conv', title: 'Maratonista', description: 'Tenha uma conversa de mais de 10 minutos', xpReward: 40 },
  { id: 'three_conv', title: 'Triplo', description: 'Complete 3 conversas hoje', xpReward: 60 },
  { id: 'vocab_master', title: 'Mestre do Vocabulário', description: 'Acerte todos os exercícios de vocabulário', xpReward: 35 },
  { id: 'early_bird', title: 'Madrugador', description: 'Pratique antes das 8h da manhã', xpReward: 25 }
];

// ============================================
// HELPERS DE GAMIFICAÇÃO
// ============================================

// Obter nível atual baseado no XP
export const getLevelFromXP = (totalXP) => {
  let currentLevel = LEVELS[0];
  for (const level of LEVELS) {
    if (totalXP >= level.xpRequired) {
      currentLevel = level;
    } else {
      break;
    }
  }
  return currentLevel;
};

// Obter próximo nível
export const getNextLevel = (currentLevel) => {
  const index = LEVELS.findIndex(l => l.level === currentLevel);
  return index < LEVELS.length - 1 ? LEVELS[index + 1] : null;
};

// Calcular progresso para próximo nível
export const getLevelProgress = (totalXP) => {
  const current = getLevelFromXP(totalXP);
  const next = getNextLevel(current.level);
  
  if (!next) return { current, next: null, progress: 100, xpNeeded: 0 };
  
  const xpInCurrentLevel = totalXP - current.xpRequired;
  const xpForNextLevel = next.xpRequired - current.xpRequired;
  const progress = Math.round((xpInCurrentLevel / xpForNextLevel) * 100);
  
  return {
    current,
    next,
    progress,
    xpNeeded: next.xpRequired - totalXP
  };
};

// Verificar conquistas desbloqueadas
export const checkAchievements = (user, unlockedIds = []) => {
  const newUnlocks = [];
  
  ACHIEVEMENTS.forEach(achievement => {
    if (!unlockedIds.includes(achievement.id) && achievement.condition(user)) {
      newUnlocks.push(achievement);
    }
  });
  
  return newUnlocks;
};

// Verificar milestone de streak
export const checkStreakMilestone = (streak) => {
  return STREAK_MILESTONES.find(m => m.days === streak);
};

// Obter desafio diário (baseado no dia)
export const getDailyChallenge = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const index = dayOfYear % DAILY_CHALLENGES.length;
  
  return {
    ...DAILY_CHALLENGES[index],
    expiresAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59)
  };
};

// Formatar tempo restante
export const formatTimeRemaining = (expiresAt) => {
  const now = new Date();
  const diff = expiresAt - now;
  
  if (diff <= 0) return 'Expirado';
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}min`;
};

// ============================================
// COMPONENTE: Card de Nível
// ============================================
export const LevelCard = ({ totalXP, compact = false }) => {
  const { current, next, progress, xpNeeded } = getLevelProgress(totalXP);

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
          <span className="text-sm font-bold text-white">{current.level}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-gray-900">{current.title}</span>
            <span className="text-xs text-gray-500">{totalXP} XP</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-4">
        {/* Level Badge */}
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold text-white">{current.level}</span>
          </div>
          {/* Stars */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex">
            {[...Array(Math.min(current.level, 5))].map((_, i) => (
              <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400 -mx-0.5" />
            ))}
          </div>
        </div>
        
        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900">Nível {current.level} - {current.title}</h3>
          
          {/* Progress Bar */}
          <div className="mt-2">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>{totalXP} XP</span>
              {next && <span>{next.xpRequired} XP</span>}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          
          {/* Next Level */}
          {next && (
            <p className="text-xs text-gray-500 mt-1">
              Próximo: <span className="font-medium">{next.title}</span> ({xpNeeded} XP)
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Badge de Conquista
// ============================================
export const AchievementBadge = ({ achievement, unlocked, onClick }) => {
  const isUnlocked = unlocked;
  
  return (
    <button
      onClick={() => onClick?.(achievement)}
      className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${
        isUnlocked 
          ? 'bg-white border-yellow-300 shadow-sm hover:shadow-md' 
          : 'bg-gray-50 border-gray-200 opacity-60'
      }`}
    >
      <div className={`text-4xl mb-2 ${!isUnlocked && 'grayscale'}`}>
        {isUnlocked ? achievement.icon : '🔒'}
      </div>
      <p className={`text-sm font-medium text-center ${isUnlocked ? 'text-gray-900' : 'text-gray-500'}`}>
        {achievement.title}
      </p>
      {isUnlocked && (
        <div className="mt-1">
          <Check className="w-4 h-4 text-green-500" />
        </div>
      )}
    </button>
  );
};

// ============================================
// COMPONENTE: Tela de Conquistas
// ============================================
export const AchievementsScreen = ({ user, unlockedAchievements, onBack }) => {
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  
  const unlockedIds = unlockedAchievements || [];
  const unlockedCount = unlockedIds.length;
  const totalCount = ACHIEVEMENTS.length;
  
  const categorizedAchievements = {
    conversation: ACHIEVEMENTS.filter(a => a.category === 'conversation'),
    streak: ACHIEVEMENTS.filter(a => a.category === 'streak'),
    performance: ACHIEVEMENTS.filter(a => a.category === 'performance'),
    level: ACHIEVEMENTS.filter(a => a.category === 'level')
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-gray-900">Conquistas</h1>
            <p className="text-sm text-gray-500">{unlockedCount}/{totalCount} desbloqueadas</p>
          </div>
          <Trophy className="w-6 h-6 text-yellow-500" />
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Conversas */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span>💬</span> Conversas
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {categorizedAchievements.conversation.map(achievement => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedIds.includes(achievement.id)}
                onClick={setSelectedAchievement}
              />
            ))}
          </div>
        </div>

        {/* Streak */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span>🔥</span> Streak
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {categorizedAchievements.streak.map(achievement => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedIds.includes(achievement.id)}
                onClick={setSelectedAchievement}
              />
            ))}
          </div>
        </div>

        {/* Desempenho */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span>⭐</span> Desempenho
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {categorizedAchievements.performance.map(achievement => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedIds.includes(achievement.id)}
                onClick={setSelectedAchievement}
              />
            ))}
          </div>
        </div>

        {/* Níveis */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span>🎖️</span> Níveis
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {categorizedAchievements.level.map(achievement => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedIds.includes(achievement.id)}
                onClick={setSelectedAchievement}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Detalhe */}
      {selectedAchievement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-xs w-full text-center">
            <div className="text-5xl mb-3">
              {unlockedIds.includes(selectedAchievement.id) ? selectedAchievement.icon : '🔒'}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedAchievement.title}</h3>
            <p className="text-gray-600 mb-4">{selectedAchievement.description}</p>
            
            {unlockedIds.includes(selectedAchievement.id) ? (
              <div className="flex items-center justify-center gap-2 text-green-600 mb-4">
                <Check className="w-5 h-5" />
                <span className="font-medium">Desbloqueada!</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 text-gray-400 mb-4">
                <Lock className="w-5 h-5" />
                <span className="font-medium">Bloqueada</span>
              </div>
            )}
            
            <button
              onClick={() => setSelectedAchievement(null)}
              className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// COMPONENTE: Card de Desafio Diário
// ============================================
export const DailyChallengeCard = ({ challenge, completed, onComplete }) => {
  const [timeRemaining, setTimeRemaining] = useState('');
  
  useEffect(() => {
    const updateTime = () => {
      setTimeRemaining(formatTimeRemaining(challenge.expiresAt));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [challenge.expiresAt]);

  return (
    <div className={`rounded-xl border-2 p-4 transition-all ${
      completed 
        ? 'bg-green-50 border-green-200' 
        : 'bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          completed ? 'bg-green-100' : 'bg-purple-100'
        }`}>
          {completed ? (
            <Check className="w-6 h-6 text-green-600" />
          ) : (
            <Zap className="w-6 h-6 text-purple-600" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-semibold ${completed ? 'text-green-800' : 'text-gray-900'}`}>
              {challenge.title}
            </h3>
            {!completed && (
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                +{challenge.xpReward} XP
              </span>
            )}
          </div>
          
          <p className={`text-sm ${completed ? 'text-green-700' : 'text-gray-600'}`}>
            {challenge.description}
          </p>
          
          {!completed && (
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              <span>Expira em {timeRemaining}</span>
            </div>
          )}
          
          {completed && (
            <p className="text-sm text-green-600 font-medium mt-2">
              ✅ Concluído!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Seção de Streak no Dashboard
// ============================================
export const StreakSection = ({ streak, maxStreak, weekProgress, onViewDetails }) => {
  const nextMilestone = STREAK_MILESTONES.find(m => m.days > streak);
  
  return (
    <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-200">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">{streak}</span>
              <span className="text-gray-600">{streak === 1 ? 'dia' : 'dias'}</span>
            </div>
            <p className="text-sm text-gray-500">Recorde: {maxStreak} dias</p>
          </div>
        </div>
        
        <button
          onClick={onViewDetails}
          className="p-2 hover:bg-orange-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-orange-600" />
        </button>
      </div>
      
      {/* Calendário Mini */}
      <StreakCalendar streak={streak} weekProgress={weekProgress} />
      
      {/* Próxima recompensa */}
      {nextMilestone && (
        <div className="mt-4 flex items-center gap-2 bg-white/50 rounded-lg p-3">
          <Gift className="w-5 h-5 text-orange-500" />
          <span className="text-sm text-orange-800">
            <strong>{nextMilestone.days - streak}</strong> {nextMilestone.days - streak === 1 ? 'dia' : 'dias'} para próxima recompensa!
          </span>
        </div>
      )}
    </div>
  );
};

// ============================================
// COMPONENTE: Calendário de Streak
// ============================================
const StreakCalendar = ({ streak, weekProgress }) => {
  const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const today = new Date().getDay();

  return (
    <div className="flex justify-center gap-2">
      {daysOfWeek.map((day, index) => {
        const isToday = index === today;
        const isCompleted = weekProgress?.[index] || false;
        const isFuture = index > today;
        
        return (
          <div key={index} className="flex flex-col items-center gap-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              isCompleted 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' 
                : isToday 
                  ? 'bg-orange-100 text-orange-600 ring-2 ring-orange-400 ring-offset-2'
                  : isFuture
                    ? 'bg-gray-100 text-gray-300'
                    : 'bg-gray-200 text-gray-400'
            }`}>
              {isCompleted ? <Check className="w-5 h-5" /> : day}
            </div>
            <span className={`text-xs ${isToday ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>
              {day}
            </span>
          </div>
        );
      })}
    </div>
  );
};
