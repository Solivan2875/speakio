import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  BookOpen, 
  CheckCircle,
  ArrowRight,
  Clock,
  MessageSquare,
  Edit3,
  TrendingUp,
  Award,
  Target,
  Lightbulb,
  Flame,
  Gift,
  ChevronRight,
  Trophy,
  Zap,
  ThumbsUp,
  X,
  Star,
  Brain
} from 'lucide-react';

// ============================================
// CONSTANTES E HELPERS
// ============================================

// Categorias de nota
const SCORE_CATEGORIES = {
  excellent: { min: 90, label: 'Excelente', emoji: '🌟', color: 'green', message: 'Desempenho excepcional!' },
  great: { min: 80, label: 'Ótimo', emoji: '🎉', color: 'emerald', message: 'Continue assim!' },
  good: { min: 70, label: 'Bom', emoji: '👍', color: 'yellow', message: 'Você está no caminho certo!' },
  regular: { min: 60, label: 'Regular', emoji: '💪', color: 'orange', message: 'Continue praticando!' },
  needsWork: { min: 0, label: 'Precisa melhorar', emoji: '📚', color: 'red', message: 'Pratique mais!' }
};

// Obter categoria baseada na nota
const getScoreCategory = (score) => {
  if (score >= 90) return SCORE_CATEGORIES.excellent;
  if (score >= 80) return SCORE_CATEGORIES.great;
  if (score >= 70) return SCORE_CATEGORIES.good;
  if (score >= 60) return SCORE_CATEGORIES.regular;
  return SCORE_CATEGORIES.needsWork;
};

// Calcular nota da sessão
const calculateScore = (chatData) => {
  const { messageCount = 0, duration = 0, corrections = [] } = chatData;
  
  let score = 100;
  
  // Penalidade por correções
  const correctionPenalty = Math.min(corrections.length * 10, 30);
  score -= correctionPenalty;
  
  // Bônus por mensagens
  const messageBonus = Math.min(messageCount * 0.5, 10);
  score += messageBonus;
  
  // Bônus por duração
  const durationMinutes = duration / 60;
  const durationBonus = Math.min(durationMinutes * 2, 10);
  score += durationBonus;
  
  return Math.max(0, Math.min(100, Math.round(score)));
};

// Calcular XP ganho por habilidade
const calculateSkillXP = (chatData, exerciseResults) => {
  const baseXP = 10;
  const { corrections = [], messageCount = 0, duration = 0 } = chatData;
  
  return {
    vocabulary: Math.min(baseXP + messageCount + (exerciseResults?.vocabularyCorrect || 0) * 3, 50),
    fluency: Math.min(baseXP + Math.floor(duration / 60) * 2 + (corrections.length === 0 ? 5 : 0), 50),
    comprehension: Math.min(baseXP + (exerciseResults?.comprehensionCorrect || 0) * 3, 50)
  };
};

// Gerar pontos fortes baseados no desempenho
const generateStrengths = (chatData, score, language) => {
  const strengths = [];
  const { messageCount = 0, duration = 0, corrections = [] } = chatData;
  
  const strengthsEN = {
    manyMessages: 'Boa variedade de vocabulário',
    longDuration: 'Respostas bem estruturadas',
    fewCorrections: 'Boa precisão gramatical',
    noCorrections: 'Gramática perfeita',
    quickResponses: 'Manteve a conversa fluindo naturalmente'
  };
  
  const strengthsES = {
    manyMessages: 'Buena participación en la conversación',
    longDuration: 'Mantuvo una conversación extendida',
    fewCorrections: 'Buena precisión gramatical',
    noCorrections: 'Gramática perfecta',
    quickResponses: 'Flujo de respuestas natural'
  };
  
  const texts = language === 'es' ? strengthsES : strengthsEN;
  
  if (messageCount >= 10) strengths.push(texts.manyMessages);
  if (duration >= 300) strengths.push(texts.longDuration);
  if (corrections.length === 0) strengths.push(texts.noCorrections);
  else if (corrections.length <= 2) strengths.push(texts.fewCorrections);
  if (messageCount >= 8 && duration <= 600) strengths.push(texts.quickResponses);
  
  // Garantir pelo menos 2 pontos fortes
  if (strengths.length < 2) {
    const defaults = language === 'es' 
      ? ['Disposición para practicar', 'Esfuerzo en la comunicación']
      : ['Disposição para praticar', 'Esforço na comunicação'];
    while (strengths.length < 2) {
      strengths.push(defaults[strengths.length]);
    }
  }
  
  return strengths.slice(0, 4);
};

// Gerar áreas para melhorar baseadas nas correções
const generateImprovements = (corrections, language) => {
  const improvements = [];
  
  const improvementMap = {
    en: {
      'were/was': 'Concordância verbal (singular/plural)',
      'a/an/the': 'Uso de artigos',
      'tense': 'Consistência de tempos verbais',
      'preposition': 'Uso de preposições',
      'word order': 'Estrutura de frases',
      default: 'Precisão gramatical geral'
    },
    es: {
      'ser/estar': 'Uso de ser vs estar',
      'género': 'Concordância de género',
      'subjuntivo': 'Uso del subjuntivo',
      'preposición': 'Uso de preposiciones',
      default: 'Precisión gramatical general'
    }
  };
  
  const map = improvementMap[language] || improvementMap.en;
  
  corrections.forEach(correction => {
    const explanation = correction.explanation?.toLowerCase() || '';
    
    if (explanation.includes('plural') || explanation.includes('singular')) {
      if (!improvements.includes(map['were/was'])) improvements.push(map['were/was']);
    } else if (explanation.includes('article') || explanation.includes('artigo')) {
      if (!improvements.includes(map['a/an/the'])) improvements.push(map['a/an/the']);
    } else if (explanation.includes('tense') || explanation.includes('tempo')) {
      if (!improvements.includes(map['tense'])) improvements.push(map['tense']);
    }
  });
  
  // Se não identificou nenhum específico
  if (improvements.length === 0 && corrections.length > 0) {
    improvements.push(map.default);
  }
  
  return improvements.slice(0, 3);
};

// Gerar dica do dia personalizada
const generateDailyTip = (improvements, language) => {
  const tips = {
    en: {
      'Concordância verbal': 'Para melhorar a concordância verbal, identifique sempre se o sujeito é singular ou plural antes de escolher a forma do verbo.',
      'Uso de artigos': 'Lembre-se: use "a" antes de sons consonantais, "an" antes de sons vocálicos, e "the" para coisas específicas.',
      'Consistência de tempos verbais': 'Escolha um tempo verbal para sua narrativa e mantenha-o a menos que tenha uma razão clara para mudar.',
      default: 'A prática faz a perfeição! Tente ter pelo menos uma conversa diária para construir suas habilidades.'
    },
    es: {
      'Uso de ser vs estar': 'Recuerda: "ser" para características permanentes, "estar" para estados temporales o ubicación.',
      'Concordância de género': 'Practica identificando el género de sustantivos nuevos cuando los aprendas.',
      default: '¡La práctica hace al maestro! Intenta tener al menos una conversación diaria.'
    }
  };
  
  const langTips = tips[language] || tips.en;
  
  // Buscar dica relevante
  for (const improvement of improvements) {
    if (langTips[improvement]) {
      return langTips[improvement];
    }
  }
  
  return langTips.default;
};

// ============================================
// COMPONENTE: Header do Feedback
// ============================================
const FeedbackHeader = ({ onClose }) => (
  <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
      <h1 className="text-lg font-semibold text-gray-900">Resumo da Prática</h1>
      <button
        onClick={onClose}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <X className="w-5 h-5 text-gray-500" />
      </button>
    </div>
  </header>
);

// ============================================
// COMPONENTE: Banner de Parabéns
// ============================================
const CongratsBanner = ({ score }) => {
  const category = getScoreCategory(score);
  
  return (
    <div className="text-center py-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="text-5xl mb-2">{category.emoji}</div>
      <h2 className="text-2xl font-bold text-gray-900">Parabéns pela prática!</h2>
      <p className="text-gray-600 mt-1">{category.message}</p>
    </div>
  );
};

// ============================================
// COMPONENTE: Resumo da Sessão
// ============================================
const SessionSummary = ({ duration, messageCount, correctionCount }) => {
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const stats = [
    { icon: Clock, label: 'Duração', value: formatDuration(duration) },
    { icon: MessageSquare, label: 'Mensagens', value: messageCount },
    { icon: Edit3, label: 'Correções', value: correctionCount }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mx-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        📊 Resumo da Sessão
      </h3>
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="text-center">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon className="w-5 h-5 text-gray-600" />
              </div>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Círculo de Pontuação
// ============================================
const ScoreCircle = ({ score, animated = true }) => {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);
  const category = getScoreCategory(score);
  
  useEffect(() => {
    if (!animated) return;
    
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [score, animated]);

  const circumference = 2 * Math.PI * 45;
  const progress = (displayScore / 100) * circumference;
  
  const colorMap = {
    green: { stroke: '#22c55e', bg: 'bg-green-100', text: 'text-green-600' },
    emerald: { stroke: '#10b981', bg: 'bg-emerald-100', text: 'text-emerald-600' },
    yellow: { stroke: '#eab308', bg: 'bg-yellow-100', text: 'text-yellow-600' },
    orange: { stroke: '#f97316', bg: 'bg-orange-100', text: 'text-orange-600' },
    red: { stroke: '#ef4444', bg: 'bg-red-100', text: 'text-red-600' }
  };
  
  const colors = colorMap[category.color] || colorMap.green;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mx-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4 text-center">
        🏆 Sua Pontuação
      </h3>
      
      <div className="flex flex-col items-center">
        {/* Círculo SVG */}
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            {/* Círculo de fundo */}
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="#e5e7eb"
              strokeWidth="10"
              fill="none"
            />
            {/* Círculo de progresso */}
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke={colors.stroke}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress}
              className="transition-all duration-300"
            />
          </svg>
          
          {/* Número no centro */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-900">{displayScore}</span>
            <span className="text-sm text-gray-500">/100</span>
          </div>
        </div>
        
        {/* Label e mensagem */}
        <div className={`mt-4 px-4 py-2 rounded-full ${colors.bg}`}>
          <span className={`font-semibold ${colors.text}`}>
            {category.emoji} {category.label}
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Card de Progresso de Habilidade
// ============================================
const SkillProgressCard = ({ skill, currentXP, gainedXP, maxXP = 100 }) => {
  const [animatedWidth, setAnimatedWidth] = useState(0);
  
  const skillConfig = {
    vocabulary: { 
      icon: BookOpen, 
      label: 'Vocabulário', 
      color: 'bg-amber-500',
      bgColor: 'bg-amber-100',
      textColor: 'text-amber-600'
    },
    fluency: { 
      icon: MessageCircle, 
      label: 'Fluência', 
      color: 'bg-blue-500',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    comprehension: { 
      icon: Brain, 
      label: 'Compreensão', 
      color: 'bg-purple-500',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    }
  };

  const config = skillConfig[skill] || skillConfig.vocabulary;
  const Icon = config.icon;
  const newXP = Math.min(currentXP + gainedXP, maxXP);
  const percentage = (newXP / maxXP) * 100;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidth(percentage);
    }, 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 ${config.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${config.textColor}`} />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">{config.label}</span>
          <span className={`text-sm font-semibold ${config.textColor}`}>+{gainedXP} XP</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`${config.color} h-2 rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${animatedWidth}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-400">{newXP} XP</span>
          <span className="text-xs text-gray-400">{maxXP} XP</span>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Seção de Progresso das Habilidades
// ============================================
const SkillsProgress = ({ skills, gainedXP }) => (
  <div className="bg-white rounded-xl border border-gray-200 p-4 mx-4">
    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
      📈 Progresso nas Habilidades
    </h3>
    <div className="space-y-4">
      <SkillProgressCard 
        skill="vocabulary" 
        currentXP={skills.vocabulary} 
        gainedXP={gainedXP.vocabulary}
      />
      <SkillProgressCard 
        skill="fluency" 
        currentXP={skills.fluency} 
        gainedXP={gainedXP.fluency}
      />
      <SkillProgressCard 
        skill="comprehension" 
        currentXP={skills.comprehension} 
        gainedXP={gainedXP.comprehension}
      />
    </div>
  </div>
);

// ============================================
// COMPONENTE: Lista de Pontos Fortes
// ============================================
const StrengthsList = ({ strengths }) => {
  if (!strengths || strengths.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mx-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        ✅ Pontos Fortes
      </h3>
      <div className="space-y-2">
        {strengths.map((strength, index) => (
          <div key={index} className="flex items-start gap-2">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <ThumbsUp className="w-3 h-3 text-green-600" />
            </div>
            <p className="text-sm text-gray-700">{strength}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Lista de Áreas para Melhorar
// ============================================
const ImprovementsList = ({ improvements }) => {
  if (!improvements || improvements.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mx-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        🎯 Áreas para Melhorar
      </h3>
      <div className="space-y-2">
        {improvements.map((improvement, index) => (
          <div key={index} className="flex items-start gap-2">
            <div className="w-5 h-5 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Target className="w-3 h-3 text-amber-600" />
            </div>
            <p className="text-sm text-gray-700">{improvement}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Card de Correção Individual
// ============================================
const CorrectionItem = ({ correction, expanded, onToggle }) => {
  const { original, corrected, explanation } = correction;

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onToggle}
        className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-red-500 line-through text-sm">{original}</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <span className="text-green-600 font-medium text-sm">{corrected}</span>
            </div>
          </div>
          <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${expanded ? 'rotate-90' : ''}`} />
        </div>
      </button>
      
      {expanded && (
        <div className="px-4 pb-4 pt-0">
          <div className="bg-gray-50 rounded-lg p-3 ml-8">
            <p className="text-sm text-gray-600 mb-2">
              <strong>📖 Explicação:</strong>
            </p>
            <p className="text-sm text-gray-700">{explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// COMPONENTE: Lista de Correções
// ============================================
const CorrectionsList = ({ corrections }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!corrections || corrections.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-4 mx-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
          📝 Correções da Conversa
        </h3>
        <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="font-medium text-green-800">Nenhuma correção!</p>
            <p className="text-sm text-green-600">Você não cometeu erros nesta conversa 🎉</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 mx-4 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          📝 Correções da Conversa ({corrections.length})
        </h3>
      </div>
      <div>
        {corrections.map((correction, index) => (
          <CorrectionItem
            key={index}
            correction={correction}
            expanded={expandedIndex === index}
            onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Dica do Dia
// ============================================
const DailyTip = ({ tip }) => (
  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 p-4 mx-4">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
        <Lightbulb className="w-5 h-5 text-indigo-600" />
      </div>
      <div>
        <h3 className="font-semibold text-indigo-900 mb-1">💡 Dica do Dia</h3>
        <p className="text-sm text-indigo-700">{tip}</p>
      </div>
    </div>
  </div>
);

// ============================================
// COMPONENTE: Atualização de Streak
// ============================================
const StreakUpdate = ({ currentStreak, weekProgress }) => {
  const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const today = new Date().getDay();
  
  // Calcular recompensa próxima
  const nextReward = currentStreak < 7 ? 7 : currentStreak < 10 ? 10 : Math.ceil(currentStreak / 10) * 10;
  const daysUntilReward = nextReward - currentStreak;

  return (
    <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-200 p-4 mx-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-orange-900">🔥 Streak Atualizado!</h3>
        <div className="flex items-center gap-1 bg-orange-100 px-3 py-1 rounded-full">
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="font-bold text-orange-700">{currentStreak}</span>
        </div>
      </div>
      
      {/* Dias da semana */}
      <div className="flex justify-between mb-4">
        {daysOfWeek.map((day, index) => {
          const isPast = index < today;
          const isToday = index === today;
          const isCompleted = weekProgress[index];
          
          return (
            <div key={index} className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                isCompleted 
                  ? 'bg-orange-500 text-white' 
                  : isToday 
                    ? 'bg-orange-200 text-orange-700 ring-2 ring-orange-400'
                    : 'bg-gray-200 text-gray-400'
              }`}>
                {isCompleted ? '✓' : day}
              </div>
              <span className={`text-xs ${isToday ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>
                {day}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Próxima recompensa */}
      <div className="flex items-center gap-2 bg-white/50 rounded-lg p-3">
        <Gift className="w-5 h-5 text-orange-500" />
        <span className="text-sm text-orange-800">
          <strong>+{daysUntilReward} dias</strong> para ganhar 1 token de skip!
        </span>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Modal de Conquista
// ============================================
const AchievementModal = ({ achievement, onClose }) => {
  if (!achievement) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center animate-bounceIn">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trophy className="w-10 h-10 text-yellow-500" />
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-1">
          Nova Conquista! 🎉
        </h2>
        
        <p className="text-2xl font-bold text-indigo-600 mb-2">
          "{achievement.title}"
        </p>
        
        <p className="text-gray-600 mb-4">
          {achievement.description}
        </p>
        
        <div className="flex justify-center gap-1 mb-6">
          {[1, 2, 3].map((star) => (
            <Star 
              key={star} 
              className={`w-8 h-8 ${star <= achievement.stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
            />
          ))}
        </div>
        
        <button
          onClick={onClose}
          className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors"
        >
          Continuar
        </button>
      </div>
      
      <style>{`
        @keyframes bounceIn {
          0% { transform: scale(0.5); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounceIn { animation: bounceIn 0.5s ease-out; }
      `}</style>
    </div>
  );
};

// ============================================
// COMPONENTE: Botões de Ação
// ============================================
const ActionButtons = ({ onDashboard, onPracticeMore }) => (
  <div className="p-4 space-y-3">
    <button
      onClick={onDashboard}
      className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
    >
      Voltar ao Dashboard
      <ArrowRight className="w-5 h-5" />
    </button>
    
    <button
      onClick={onPracticeMore}
      className="w-full py-3 text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
    >
      Praticar mais com outro material
    </button>
  </div>
);

// ============================================
// COMPONENTE PRINCIPAL: Tela de Feedback
// ============================================
export const FeedbackScreen = ({ 
  chatData, 
  exerciseResults,
  user, 
  preferences,
  onDashboard, 
  onPracticeMore,
  onUpdateUser
}) => {
  const [showAchievement, setShowAchievement] = useState(null);
  const [hasUpdatedUser, setHasUpdatedUser] = useState(false);

  // Validação de dados
  if (!chatData || !user || !preferences) {
    console.error('Dados incompletos no FeedbackScreen:', { chatData, user, preferences });
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">Erro ao carregar feedback</p>
          <button 
            onClick={onDashboard}
            className="text-indigo-600 font-medium"
          >
            Voltar ao Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Calcular métricas
  const score = calculateScore(chatData);
  const gainedXP = calculateSkillXP(chatData, exerciseResults);
  const strengths = generateStrengths(chatData, score, preferences?.language || 'en');
  const improvements = generateImprovements(chatData.corrections || [], preferences?.language || 'en');
  const dailyTip = generateDailyTip(improvements, preferences?.language || 'en');

  // Atualizar usuário uma vez
  useEffect(() => {
    if (hasUpdatedUser) return;
    
    // Atualizar skills do usuário
    const updatedSkills = {
      vocabulary: Math.min(user.skills.vocabulary + gainedXP.vocabulary, 100),
      fluency: Math.min(user.skills.fluency + gainedXP.fluency, 100),
      comprehension: Math.min(user.skills.comprehension + gainedXP.comprehension, 100)
    };

    // Atualizar streak (se é primeira conversa do dia)
    const today = new Date().toDateString();
    const lastPractice = user.lastPracticeDate;
    const isNewDay = lastPractice !== today;
    
    let newStreak = user.streak;
    let newSkipTokens = user.skipTokens;
    
    if (isNewDay) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastPractice === yesterday.toDateString()) {
        // Continuou o streak
        newStreak = user.streak + 1;
      } else if (!lastPractice) {
        // Primeira vez
        newStreak = 1;
      } else {
        // Perdeu o streak
        newStreak = 1;
      }
      
      // Verificar recompensa de streak
      if (newStreak === 7 || newStreak === 10 || (newStreak > 10 && newStreak % 10 === 0)) {
        newSkipTokens += 1;
      }
    }

    // Verificar conquistas
    const conversationCount = (user.conversationCount || 0) + 1;
    
    if (conversationCount === 1) {
      setShowAchievement({
        title: 'Primeira Conversa',
        description: 'Você completou sua primeira conversa!',
        stars: 1
      });
    } else if (conversationCount === 5) {
      setShowAchievement({
        title: 'Conversador Iniciante',
        description: 'Complete 5 conversas com a IA',
        stars: 2
      });
    } else if (conversationCount === 25) {
      setShowAchievement({
        title: 'Praticante Dedicado',
        description: 'Complete 25 conversas com a IA',
        stars: 3
      });
    }

    // Atualizar meta semanal
    const newWeeklyCompleted = Math.min(user.weeklyGoal.completed + 1, user.weeklyGoal.target);

    // Enviar atualização
    onUpdateUser({
      ...user,
      skills: updatedSkills,
      streak: newStreak,
      skipTokens: newSkipTokens,
      conversationCount,
      lastPracticeDate: today,
      weeklyGoal: {
        ...user.weeklyGoal,
        completed: newWeeklyCompleted
      },
      totalPoints: user.totalPoints + score
    });

    setHasUpdatedUser(true);
  }, []);

  // Calcular progresso da semana
  const getWeekProgress = () => {
    // Simulação - em produção viria do histórico do usuário
    const today = new Date().getDay();
    const progress = Array(7).fill(false);
    
    // Marcar dias do streak atual
    for (let i = 0; i < Math.min(user.streak, 7); i++) {
      const dayIndex = (today - i + 7) % 7;
      progress[dayIndex] = true;
    }
    
    return progress;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <FeedbackHeader onClose={onDashboard} />

      {/* Conteúdo scrollável */}
      <div className="pb-24">
        {/* Banner de Parabéns */}
        <CongratsBanner score={score} />

        {/* Conteúdo */}
        <div className="space-y-4 py-4">
          {/* Resumo da Sessão */}
          <SessionSummary
            duration={chatData.duration || 0}
            messageCount={chatData.messageCount || 0}
            correctionCount={(chatData.corrections || []).length}
          />

          {/* Pontuação */}
          <ScoreCircle score={score} />

          {/* Streak (se aumentou) */}
          {user.streak > 0 && (
            <StreakUpdate 
              currentStreak={user.streak} 
              weekProgress={getWeekProgress()}
            />
          )}

          {/* Progresso nas Habilidades */}
          <SkillsProgress 
            skills={user.skills} 
            gainedXP={gainedXP}
          />

          {/* Pontos Fortes */}
          <StrengthsList strengths={strengths} />

          {/* Áreas para Melhorar */}
          <ImprovementsList improvements={improvements} />

          {/* Lista de Correções */}
          <CorrectionsList corrections={chatData.corrections || []} />

          {/* Dica do Dia */}
          <DailyTip tip={dailyTip} />
        </div>

        {/* Botões de Ação */}
        <ActionButtons 
          onDashboard={onDashboard}
          onPracticeMore={onPracticeMore}
        />
      </div>

      {/* Modal de Conquista */}
      <AchievementModal
        achievement={showAchievement}
        onClose={() => setShowAchievement(null)}
      />
    </div>
  );
};

export default FeedbackScreen;
