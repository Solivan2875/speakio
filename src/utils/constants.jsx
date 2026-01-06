// ============================================
// IDIOMAS DISPONÍVEIS
// ============================================
export const AVAILABLE_LANGUAGES = [
  { code: 'en', name: 'Inglês', nativeName: 'English', flag: '🇺🇸', available: true },
  { code: 'es', name: 'Espanhol', nativeName: 'Español', flag: '🇪🇸', available: true },
  { code: 'fr', name: 'Francês', nativeName: 'Français', flag: '🇫🇷', available: true },
  { code: 'de', name: 'Alemão', nativeName: 'Deutsch', flag: '🇩🇪', available: true },
  { code: 'it', name: 'Italiano', nativeName: 'Italiano', flag: '🇮🇹', available: true },
  { code: 'ja', name: 'Japonês', nativeName: '日本語', flag: '🇯🇵', available: false },
  { code: 'zh', name: 'Chinês', nativeName: '中文', flag: '🇨🇳', available: false },
  { code: 'ko', name: 'Coreano', nativeName: '한국어', flag: '🇰🇷', available: false }
];

// ============================================
// NÍVEIS DO USUÁRIO
// ============================================
export const LEVELS = [
  { level: 1, title: 'Iniciante', xpRequired: 0, color: 'bg-green-500' },
  { level: 2, title: 'Principiante', xpRequired: 100, color: 'bg-green-600' },
  { level: 3, title: 'Básico', xpRequired: 250, color: 'bg-blue-400' },
  { level: 4, title: 'Elementar', xpRequired: 500, color: 'bg-blue-500' },
  { level: 5, title: 'Intermediário', xpRequired: 1000, color: 'bg-indigo-500' },
  { level: 6, title: 'Intermediário Alto', xpRequired: 2000, color: 'bg-indigo-600' },
  { level: 7, title: 'Avançado', xpRequired: 4000, color: 'bg-purple-500' },
  { level: 8, title: 'Fluente', xpRequired: 7000, color: 'bg-purple-600' },
  { level: 9, title: 'Muito Fluente', xpRequired: 11000, color: 'bg-pink-500' },
  { level: 10, title: 'Nativo', xpRequired: 16000, color: 'bg-pink-600' }
];

// ============================================
// CONQUISTAS
// ============================================
export const ACHIEVEMENTS = [
  // Categoria: Conversas
  { id: 'conv_1', category: 'conversation', title: 'Primeira Conversa', description: 'Complete sua primeira conversa', icon: '💬', xpReward: 20, condition: { type: 'conversations', value: 1 } },
  { id: 'conv_5', category: 'conversation', title: 'Conversador', description: 'Complete 5 conversas', icon: '🗣️', xpReward: 50, condition: { type: 'conversations', value: 5 } },
  { id: 'conv_10', category: 'conversation', title: 'Social Butterfly', description: 'Complete 10 conversas', icon: '🦋', xpReward: 100, condition: { type: 'conversations', value: 10 } },
  { id: 'conv_25', category: 'conversation', title: 'Mestre da Conversa', description: 'Complete 25 conversas', icon: '🎭', xpReward: 250, condition: { type: 'conversations', value: 25 } },
  
  // Categoria: Streak
  { id: 'streak_3', category: 'streak', title: 'Sequência de 3 Dias', description: 'Mantenha streak por 3 dias', icon: '🔥', xpReward: 30, condition: { type: 'streak', value: 3 } },
  { id: 'streak_7', category: 'streak', title: 'Semana Perfeita', description: 'Mantenha streak por 7 dias', icon: '⚡', xpReward: 70, condition: { type: 'streak', value: 7 } },
  { id: 'streak_14', category: 'streak', title: 'Dedicação Forte', description: 'Mantenha streak por 14 dias', icon: '💪', xpReward: 150, condition: { type: 'streak', value: 14 } },
  { id: 'streak_30', category: 'streak', title: 'Mês Ininterrupto', description: 'Mantenha streak por 30 dias', icon: '🏆', xpReward: 300, condition: { type: 'streak', value: 30 } },
  
  // Categoria: Desempenho
  { id: 'perf_90', category: 'performance', title: 'Quase Perfeito', description: 'Pontuação de 90+ em uma conversa', icon: '⭐', xpReward: 40, condition: { type: 'score', value: 90 } },
  { id: 'perf_100', category: 'performance', title: 'Perfeito!', description: 'Pontuação de 100 em uma conversa', icon: '🌟', xpReward: 100, condition: { type: 'score', value: 100 } },
  { id: 'perf_words_50', category: 'performance', title: 'Construtor de Vocabulário', description: 'Aprenda 50 palavras', icon: '📚', xpReward: 60, condition: { type: 'words', value: 50 } },
  { id: 'perf_no_errors', category: 'performance', title: 'Sem Erros', description: 'Complete uma conversa sem erros', icon: '✨', xpReward: 80, condition: { type: 'noErrors', value: 1 } },
  
  // Categoria: Nível
  { id: 'level_2', category: 'level', title: 'Primeiro Level Up', description: 'Atinga nível 2', icon: '🎯', xpReward: 25, condition: { type: 'level', value: 2 } },
  { id: 'level_5', category: 'level', title: 'Intermediário', description: 'Atinga nível 5', icon: '🚀', xpReward: 100, condition: { type: 'level', value: 5 } },
  { id: 'level_10', category: 'level', title: 'Nativo Virtual', description: 'Atinga nível 10', icon: '👑', xpReward: 500, condition: { type: 'level', value: 10 } }
];

// ============================================
// PLANOS E LIMITES
// ============================================
export const PLANS = {
  free: { name: 'Free', price: 0, chatLimit: 5, skipTokens: 1, features: ['5 min de conversa/dia', '1 skip token', 'Acesso básico'] },
  basic: { name: 'Basic', price: 9.99, chatLimit: 10, skipTokens: 3, features: ['10 min de conversa/dia', '3 skip tokens', 'Sem anúncios'] },
  plus: { name: 'Plus', price: 19.99, chatLimit: 20, skipTokens: 5, features: ['20 min de conversa/dia', '5 skip tokens', 'Exercícios premium'] },
  pro: { name: 'Pro', price: 29.99, chatLimit: 30, skipTokens: 10, features: ['30 min de conversa/dia', '10 skip tokens', 'Todos os recursos'] }
};

// ============================================
// MODOS DE CORREÇÃO
// ============================================
export const CORRECTION_MODES = [
  { value: 'during', label: 'Durante a conversa', description: 'Receba correções em tempo real' },
  { value: 'after', label: 'Após a conversa', description: 'Veja todas as correções no final' },
  { value: 'none', label: 'Sem correções', description: 'Pratique livremente' }
];

// ============================================
// HABILIDADES
// ============================================
export const SKILLS = [
  { key: 'vocabulary', label: 'Vocabulário', icon: 'BookOpen', color: 'bg-amber-500' },
  { key: 'fluency', label: 'Fluência', icon: 'MessageCircle', color: 'bg-blue-500' },
  { key: 'comprehension', label: 'Compreensão', icon: 'Brain', color: 'bg-purple-500' }
];

// ============================================
// NÍVEIS INICIAIS
// ============================================
export const INITIAL_LEVELS = [
  { value: 'beginner', label: 'Iniciante', icon: '🌱' },
  { value: 'intermediate', label: 'Intermediário', icon: '🎯' },
  { value: 'advanced', label: 'Avançado', icon: '🚀' }
];
