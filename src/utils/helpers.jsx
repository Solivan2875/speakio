import { LEVELS, ACHIEVEMENTS } from './constants.jsx';

// ============================================
// HELPER: Calcular progresso do nível
// ============================================
export const getLevelProgress = (totalXP) => {
  // Encontrar o nível atual
  let currentLevel = LEVELS[0];
  let nextLevel = LEVELS[1];
  
  for (let i = 0; i < LEVELS.length; i++) {
    if (totalXP >= LEVELS[i].xpRequired) {
      currentLevel = LEVELS[i];
      nextLevel = LEVELS[i + 1] || null;
    }
  }
  
  // Calcular progresso
  const progress = nextLevel
    ? ((totalXP - currentLevel.xpRequired) / (nextLevel.xpRequired - currentLevel.xpRequired)) * 100
    : 100;
  
  return {
    current: currentLevel,
    next: nextLevel,
    progress: Math.min(100, Math.max(0, progress)),
    xpNeeded: nextLevel ? nextLevel.xpRequired - totalXP : 0
  };
};

// ============================================
// HELPER: Criar perfil vazio para idioma
// ============================================
export const createEmptyProfile = (languageCode, initialLevel = 'beginner') => {
  const levelMapping = {
    beginner: { level: 1, xp: 0 },
    intermediate: { level: 4, xp: 500 },
    advanced: { level: 7, xp: 4000 }
  };
  
  const initial = levelMapping[initialLevel] || levelMapping.beginner;
  
  return {
    code: languageCode,
    isActive: true,
    createdAt: Date.now(),
    
    // Progresso
    level: initial.level,
    totalXP: initial.xp,
    streak: 0,
    maxStreak: 0,
    lastPracticeDate: null,
    
    // Skills (0-100)
    skills: {
      vocabulary: 20 + Math.floor(Math.random() * 20),
      fluency: 20 + Math.floor(Math.random() * 20),
      comprehension: 20 + Math.floor(Math.random() * 20)
    },
    
    // Estatísticas
    stats: {
      conversationCount: 0,
      wordsLearned: 0,
      totalTimeMinutes: 0,
      materialsUsed: 0,
      perfectScores: 0,
      noErrorConversations: 0
    },
    
    // Conquistas
    unlockedAchievements: [],
    
    // Preferências
    preferences: {
      correctionMode: 'during',
      voiceEnabled: true,
      difficulty: 'auto'
    }
  };
};

// ============================================
// HELPER: Verificar novas conquistas
// ============================================
export const checkAchievements = (profile) => {
  const unlockedIds = profile.unlockedAchievements || [];
  const newAchievements = [];
  
  ACHIEVEMENTS.forEach((achievement) => {
    if (unlockedIds.includes(achievement.id)) return;
    
    let unlocked = false;
    
    switch (achievement.condition.type) {
      case 'conversations':
        unlocked = profile.stats.conversationCount >= achievement.condition.value;
        break;
      case 'streak':
        unlocked = profile.streak >= achievement.condition.value;
        break;
      case 'level':
        unlocked = profile.level >= achievement.condition.value;
        break;
      case 'words':
        unlocked = profile.stats.wordsLearned >= achievement.condition.value;
        break;
      case 'score':
        // Verificado separadamente no feedback
        break;
      case 'noErrors':
        unlocked = profile.stats.noErrorConversations >= achievement.condition.value;
        break;
    }
    
    if (unlocked) {
      newAchievements.push(achievement);
    }
  });
  
  return newAchievements;
};

// ============================================
// HELPER: Calcular XP ganho na conversa
// ============================================
export const calculateConversationXP = (score, timeMinutes) => {
  const baseXP = 10;
  const scoreBonus = Math.floor((score / 100) * 20);
  const timeBonus = Math.min(Math.floor(timeMinutes / 5) * 5, 15);
  
  return baseXP + scoreBonus + timeBonus;
};

// ============================================
// HELPER: Calcular pontuação de habilidades
// ============================================
export const calculateSkills = (chatData) => {
  const { totalMessages, corrections, newWords } = chatData;
  
  // Vocabulário: baseado em novas palavras e correções de vocabulário
  const vocabCorrections = corrections.filter(c => c.type === 'vocabulary').length;
  const vocabulary = Math.min(100, 50 + (newWords.length * 2) - (vocabCorrections * 3));
  
  // Fluência: baseado em correções gramaticais e tempo de resposta
  const grammarCorrections = corrections.filter(c => c.type === 'grammar').length;
  const fluency = Math.min(100, 50 - (grammarCorrections * 2));
  
  // Compreensão: baseado na relevância das respostas (simulado)
  const comprehension = Math.min(100, 50 + Math.random() * 30);
  
  return {
    vocabulary: Math.max(0, Math.floor(vocabulary)),
    fluency: Math.max(0, Math.floor(fluency)),
    comprehension: Math.max(0, Math.floor(comprehension))
  };
};

// ============================================
// HELPER: Gerar desafio diário
// ============================================
export const getDailyChallenge = () => {
  const challenges = [
    { id: 1, title: 'Conversa de 5 minutos', description: 'Pratique por pelo menos 5 minutos', target: 5, unit: 'min', icon: '⏱️' },
    { id: 2, title: '10 Mensagens', description: 'Envie 10 mensagens na conversa', target: 10, unit: 'msg', icon: '💬' },
    { id: 3, title: 'Pontuação 80+', description: 'Alcance pontuação acima de 80', target: 80, unit: 'pts', icon: '🎯' },
    { id: 4, title: 'Sem Erros', description: 'Complete uma conversa sem erros', target: 0, unit: 'err', icon: '✨' },
    { id: 5, title: 'Aprenda 5 Palavras', description: 'Aprenda 5 novas palavras', target: 5, unit: 'pal', icon: '📚' }
  ];
  
  // Baseado no dia do mês para ser consistente
  const dayOfMonth = new Date().getDate();
  return challenges[dayOfMonth % challenges.length];
};

// ============================================
// HELPER: Verificar se houve perda de streak
// ============================================
export const checkStreak = (lastPracticeDate) => {
  if (!lastPracticeDate) return { lost: false, newStreak: 0 };
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastPractice = new Date(lastPracticeDate);
  lastPractice.setHours(0, 0, 0, 0);
  
  const diffDays = Math.floor((today - lastPractice) / (1000 * 60 * 60 * 24));
  
  if (diffDays <= 1) {
    return { lost: false, continueStreak: true };
  }
  
  if (diffDays === 2) {
    return { lost: true, reset: true };
  }
  
  return { lost: true, newStreak: 0 };
};

// ============================================
// HELPER: Formatar tempo
// ============================================
export const formatTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}min`;
  return `${hours}h ${mins}min`;
};

// ============================================
// HELPER: Gerar dica do dia
// ============================================
export const getDailyTip = (language) => {
  const tips = {
    en: [
      'Practice speaking out loud every day, even if you\'re alone!',
      'Watch movies or series in English with subtitles.',
      'Don\'t be afraid to make mistakes - they help you learn!',
      'Learn 5 new words every day and use them in sentences.',
      'Think in English instead of translating in your head.'
    ],
    es: [
      'Practica hablando en voz alta todos los días, ¡aunque estés solo!',
      'Mira películas o series en español con subtítulos.',
      'No tengas miedo de cometer errores ¡te ayudan a aprender!',
      'Aprende 5 palabras nuevas cada día y úsalas en oraciones.',
      'Piensa en español en lugar de traducir en tu cabeza.'
    ]
  };
  
  const langTips = tips[language] || tips.en;
  const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  return langTips[dayOfYear % langTips.length];
};

// ============================================
// HELPER: Migrar usuário antigo para multi-idioma
// ============================================
export const migrateUserToMultiLanguage = (oldUser, AVAILABLE_LANGUAGES) => {
  // Se já tem languageProfiles, não precisa migrar
  if (oldUser.languageProfiles) return oldUser;
  
  // Criar perfil do idioma atual
  const currentLanguage = oldUser.preferences?.language || 'en';
  const langInfo = AVAILABLE_LANGUAGES.find(l => l.code === currentLanguage);
  
  const profile = {
    code: currentLanguage,
    name: langInfo?.name || currentLanguage,
    nativeName: langInfo?.nativeName || currentLanguage,
    flag: langInfo?.flag || '🌐',
    isActive: true,
    createdAt: oldUser.createdAt || Date.now(),
    
    // Migrar dados existentes
    level: oldUser.level || 1,
    totalXP: oldUser.totalXP || 0,
    streak: oldUser.streak || 0,
    maxStreak: oldUser.maxStreak || 0,
    lastPracticeDate: oldUser.lastPracticeDate,
    
    skills: oldUser.skills || { vocabulary: 0, fluency: 0, comprehension: 0 },
    
    stats: {
      conversationCount: oldUser.conversationCount || 0,
      wordsLearned: oldUser.wordsLearned || 0,
      totalTimeMinutes: oldUser.totalTimeMinutes || 0,
      materialsUsed: oldUser.materialsUsed || 0,
      perfectScores: oldUser.perfectScores || 0,
      noErrorConversations: oldUser.noErrorConversations || 0
    },
    
    unlockedAchievements: oldUser.unlockedAchievements || [],
    
    preferences: {
      correctionMode: oldUser.preferences?.correctionMode || 'during',
      voiceEnabled: true,
      difficulty: 'auto'
    }
  };
  
  return {
    ...oldUser,
    activeLanguage: currentLanguage,
    languageProfiles: {
      [currentLanguage]: profile
    }
  };
};
