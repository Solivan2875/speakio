import React, { useState } from 'react';
import { 
  ChevronLeft,
  Flame,
  Trophy,
  MessageCircle,
  BookOpen,
  Clock,
  FileText,
  Settings,
  X,
  Check,
  Brain
} from 'lucide-react';
import { getLevelProgress, ACHIEVEMENTS } from '../gamification/GamificationUI';

// ============================================
// COMPONENTE: Estatísticas do Idioma
// ============================================
export const LanguageStats = ({ stats }) => {
  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}min`;
    return `${hours}h ${mins}min`;
  };

  const statItems = [
    { icon: Flame, label: 'Streak Atual', value: stats.streak, suffix: ' dias', color: 'text-orange-500' },
    { icon: Trophy, label: 'Maior Streak', value: stats.maxStreak, suffix: ' dias', color: 'text-yellow-500' },
    { icon: MessageCircle, label: 'Conversas', value: stats.conversationCount, suffix: '', color: 'text-blue-500' },
    { icon: BookOpen, label: 'Palavras', value: stats.wordsLearned, suffix: '', color: 'text-green-500' },
    { icon: Clock, label: 'Tempo Total', value: formatTime(stats.totalTimeMinutes), suffix: '', color: 'text-purple-500' },
    { icon: FileText, label: 'Materiais', value: stats.materialsUsed, suffix: '', color: 'text-indigo-500' }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
        📊 Estatísticas
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {statItems.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center`}>
              <item.icon className={`w-5 h-5 ${item.color}`} />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-900">
                {typeof item.value === 'number' ? item.value : item.value}{item.suffix}
              </p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Skills do Idioma
// ============================================
export const LanguageSkills = ({ skills }) => {
  const skillConfig = [
    { key: 'vocabulary', label: 'Vocabulário', color: 'bg-amber-500', icon: BookOpen },
    { key: 'fluency', label: 'Fluência', color: 'bg-blue-500', icon: MessageCircle },
    { key: 'comprehension', label: 'Compreensão', color: 'bg-purple-500', icon: Brain }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
        📈 Habilidades
      </h3>
      
      <div className="space-y-4">
        {skillConfig.map((skill) => (
          <div key={skill.key}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <skill.icon className="w-4 h-4 text-gray-400" />
                {skill.label}
              </span>
              <span className="text-sm font-semibold text-gray-900">{skills[skill.key]}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`${skill.color} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${skills[skill.key]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Conquistas do Idioma (Mini)
// ============================================
export const LanguageAchievementsMini = ({ unlockedIds, totalCount, onViewAll }) => {
  const unlockedAchievements = ACHIEVEMENTS.filter(a => unlockedIds.includes(a.id));
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          🏅 Conquistas
        </h3>
        <span className="text-sm text-gray-500">{unlockedIds.length}/{totalCount}</span>
      </div>
      
      {/* Grid de badges */}
      <div className="flex flex-wrap gap-2 mb-3">
        {unlockedAchievements.slice(0, 12).map((achievement) => (
          <div 
            key={achievement.id}
            className="w-8 h-8 bg-yellow-50 rounded-lg flex items-center justify-center"
            title={achievement.title}
          >
            <span className="text-lg">{achievement.icon}</span>
          </div>
        ))}
        {unlockedIds.length > 12 && (
          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-medium text-gray-500">
            +{unlockedIds.length - 12}
          </div>
        )}
      </div>
      
      <button
        onClick={onViewAll}
        className="w-full py-2 text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
      >
        Ver todas →
      </button>
    </div>
  );
};

// ============================================
// COMPONENTE: Configurações do Idioma
// ============================================
export const LanguageSettingsModal = ({ isOpen, profile, onSave, onClose }) => {
  const [settings, setSettings] = useState({
    correctionMode: profile?.preferences?.correctionMode || 'during',
    voiceEnabled: profile?.preferences?.voiceEnabled ?? true,
    difficulty: profile?.preferences?.difficulty || 'auto'
  });

  if (!isOpen || !profile) return null;

  const handleSave = () => {
    onSave(settings);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <span className="text-xl">{profile.flag}</span>
            <h2 className="text-lg font-semibold text-gray-900">
              Configurações - {profile.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Modo de Correção */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modo de Correção
            </label>
            <div className="space-y-2">
              {[
                { value: 'during', label: 'Durante a conversa', desc: 'Receba correções em tempo real' },
                { value: 'after', label: 'Após a conversa', desc: 'Veja todas as correções no final' },
                { value: 'none', label: 'Sem correções', desc: 'Pratique livremente' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSettings({ ...settings, correctionMode: option.value })}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                    settings.correctionMode === option.value
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                    settings.correctionMode === option.value
                      ? 'border-indigo-500 bg-indigo-500'
                      : 'border-gray-300'
                  }`}>
                    {settings.correctionMode === option.value && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{option.label}</p>
                    <p className="text-sm text-gray-500">{option.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Voz */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-medium text-gray-900">Entrada por Voz</p>
              <p className="text-sm text-gray-500">Falar em vez de digitar</p>
            </div>
            <button
              onClick={() => setSettings({ ...settings, voiceEnabled: !settings.voiceEnabled })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.voiceEnabled ? 'bg-indigo-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                settings.voiceEnabled ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>

          {/* Dificuldade */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nível de Dificuldade
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'auto', label: 'Auto', icon: '🎯' },
                { value: 'easy', label: 'Fácil', icon: '🌱' },
                { value: 'hard', label: 'Difícil', icon: '🔥' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSettings({ ...settings, difficulty: option.value })}
                  className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                    settings.difficulty === option.value
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-xl mb-1">{option.icon}</span>
                  <span className="text-sm font-medium text-gray-900">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Tela de Detalhes do Idioma
// ============================================
export const LanguageProfileDetail = ({ profile, onBack, onPractice, onViewAchievements, onSettings, onUpdateSettings }) => {
  const [showSettings, setShowSettings] = useState(false);
  const levelProgress = getLevelProgress(profile.totalXP);

  const handleSaveSettings = (newSettings) => {
    onUpdateSettings(newSettings);
    setShowSettings(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Settings Modal */}
      <LanguageSettingsModal
        isOpen={showSettings}
        profile={profile}
        onSave={handleSaveSettings}
        onClose={() => setShowSettings(false)}
      />

      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{profile.flag}</span>
              <h1 className="text-lg font-semibold text-gray-900">{profile.name}</h1>
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Level Card */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">{profile.level}</span>
            </div>
            <div>
              <p className="text-white/80 text-sm">Nível {profile.level}</p>
              <p className="text-xl font-bold">{levelProgress.current.title}</p>
            </div>
          </div>
          
          {/* XP Progress */}
          <div>
            <div className="flex justify-between text-sm text-white/80 mb-1">
              <span>{profile.totalXP} XP</span>
              {levelProgress.next && <span>{levelProgress.next.xpRequired} XP</span>}
            </div>
            <div className="w-full bg-white/30 rounded-full h-3">
              <div 
                className="bg-white h-3 rounded-full transition-all"
                style={{ width: `${levelProgress.progress}%` }}
              />
            </div>
            {levelProgress.next && (
              <p className="text-sm text-white/80 mt-2">
                Faltam <strong>{levelProgress.xpNeeded} XP</strong> para {levelProgress.next.title}
              </p>
            )}
          </div>
        </div>

        {/* Stats */}
        <LanguageStats 
          stats={{
            streak: profile.streak,
            maxStreak: profile.maxStreak,
            conversationCount: profile.stats.conversationCount,
            wordsLearned: profile.stats.wordsLearned,
            totalTimeMinutes: profile.stats.totalTimeMinutes,
            materialsUsed: profile.stats.materialsUsed
          }} 
        />

        {/* Skills */}
        <LanguageSkills skills={profile.skills} />

        {/* Achievements */}
        <LanguageAchievementsMini
          unlockedIds={profile.unlockedAchievements}
          totalCount={ACHIEVEMENTS.length}
          onViewAll={onViewAchievements}
        />

        {/* Practice Button */}
        <button
          onClick={onPractice}
          className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
        >
          <MessageCircle className="w-5 h-5" />
          Praticar {profile.name}
        </button>
      </div>
    </div>
  );
};
