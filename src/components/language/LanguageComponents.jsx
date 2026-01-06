import React, { useState } from 'react';
import { 
  Globe,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Plus,
  Check,
  Star,
  Flame,
  MessageCircle,
  BookOpen,
  Clock,
  FileText,
  Trophy,
  Settings,
  X,
  Lock,
  Brain
} from 'lucide-react';
import { getLevelProgress, ACHIEVEMENTS } from '../gamification/GamificationUI';
import { useLanguage } from '../../contexts/LanguageContext';

// ============================================
// CONSTANTES DE IDIOMAS
// ============================================
export const AVAILABLE_LANGUAGES = [
  { code: 'en', name: 'Inglês', nativeName: 'English', flag: '🇺🇸', available: true },
  { code: 'es', name: 'Español', nativeName: 'Español', flag: '🇪🇸', available: true },
  { code: 'fr', name: 'Francês', nativeName: 'Français', flag: '🇫🇷', available: true },
  { code: 'de', name: 'Alemão', nativeName: 'Deutsch', flag: '🇩🇪', available: true },
  { code: 'it', name: 'Italiano', nativeName: 'Italiano', flag: '🇮🇹', available: true },
  { code: 'ja', name: 'Japonês', nativeName: '日本語', flag: '🇯🇵', available: false },
  { code: 'zh', name: 'Chinês', nativeName: '中文', flag: '🇨🇳', available: false },
  { code: 'ko', name: 'Coreano', nativeName: '한국어', flag: '🇰🇷', available: false }
];

export const INITIAL_LEVELS = [
  { id: 'beginner', label: 'Iniciante', description: 'Nunca estudei ou sei apenas o básico', icon: '🌱', startLevel: 1, startXP: 0 },
  { id: 'intermediate', label: 'Intermediário', description: 'Consigo entender e formar frases simples', icon: '📚', startLevel: 3, startXP: 250 },
  { id: 'advanced', label: 'Avançado', description: 'Consigo conversar sobre diversos temas', icon: '🎓', startLevel: 5, startXP: 700 }
];

// Criar perfil vazio para novo idioma
export const createEmptyProfile = (languageCode, initialLevel = 'beginner') => {
  const langInfo = AVAILABLE_LANGUAGES.find(l => l.code === languageCode);
  const levelInfo = INITIAL_LEVELS.find(l => l.id === initialLevel);
  
  return {
    id: languageCode,
    code: languageCode,
    name: langInfo?.name || languageCode,
    nativeName: langInfo?.nativeName || languageCode,
    flag: langInfo?.flag || '🌐',
    isActive: true,
    createdAt: Date.now(),
    
    level: levelInfo?.startLevel || 1,
    totalXP: levelInfo?.startXP || 0,
    
    streak: 0,
    maxStreak: 0,
    lastPracticeDate: null,
    
    skills: {
      vocabulary: 0,
      fluency: 0,
      comprehension: 0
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
};

// ============================================
// COMPONENTE: Seletor de Idioma (Dropdown)
// ============================================
export const LanguageSelector = ({ compact = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { activeProfile, profilesList, switchLanguage, showAddLanguageModal } = useLanguage();

  if (!activeProfile) return null;

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 bg-white border border-gray-200 rounded-xl transition-all hover:border-gray-300 ${
          compact ? 'px-3 py-2' : 'px-4 py-2.5'
        }`}
      >
        <span className="text-xl">{activeProfile.flag}</span>
        {!compact && (
          <span className="font-medium text-gray-900">{activeProfile.name}</span>
        )}
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu */}
          <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
            {/* Idiomas ativos */}
            {profilesList.map((profile) => (
              <button
                key={profile.code}
                onClick={() => {
                  switchLanguage(profile.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                  profile.code === activeProfile.code ? 'bg-indigo-50' : ''
                }`}
              >
                <span className="text-2xl">{profile.flag}</span>
                <div className="flex-1 text-left">
                  <p className="font-medium text-gray-900">{profile.name}</p>
                  <p className="text-xs text-gray-500">Nível {profile.level}</p>
                </div>
                {profile.code === activeProfile.code && (
                  <Check className="w-5 h-5 text-indigo-600" />
                )}
              </button>
            ))}
            
            {/* Separador */}
            <div className="border-t border-gray-100" />
            
            {/* Adicionar idioma */}
            <button
              onClick={() => {
                setIsOpen(false);
                showAddLanguageModal();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-indigo-600"
            >
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </div>
              <span className="font-medium">Adicionar idioma</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// ============================================
// COMPONENTE: Modal Adicionar Idioma
// ============================================
export const AddLanguageModal = ({ isOpen, availableLanguages, onSelectLanguage, onClose }) => {
  if (!isOpen) return null;

  const comingSoon = AVAILABLE_LANGUAGES.filter(l => !l.available);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Adicionar Idioma</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {/* Disponíveis */}
          {availableLanguages.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-500 mb-3">
                Qual idioma você quer aprender?
              </p>
              <div className="space-y-2">
                {availableLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => onSelectLanguage(lang.code)}
                    className="w-full flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all"
                  >
                    <span className="text-3xl">{lang.flag}</span>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-gray-900">{lang.name}</p>
                      <p className="text-sm text-gray-500">{lang.nativeName}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Em breve */}
          {comingSoon.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Em breve
              </p>
              <div className="grid grid-cols-3 gap-2">
                {comingSoon.map((lang) => (
                  <div
                    key={lang.code}
                    className="flex flex-col items-center p-3 bg-gray-50 rounded-xl opacity-60"
                  >
                    <span className="text-2xl mb-1 grayscale">{lang.flag}</span>
                    <p className="text-xs text-gray-500">{lang.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mensagem se não há idiomas disponíveis */}
          {availableLanguages.length === 0 && (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">🎉</div>
              <p className="text-gray-600">
                Você já está aprendendo todos os idiomas disponíveis!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Modal Configurar Novo Idioma
// ============================================
export const SetupLanguageModal = ({ isOpen, language, onConfirm, onClose }) => {
  const [selectedLevel, setSelectedLevel] = useState('beginner');

  if (!isOpen || !language) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="text-center pt-6 pb-4">
          <div className="text-5xl mb-2">{language.flag}</div>
          <h2 className="text-xl font-bold text-gray-900">{language.name}</h2>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-center text-gray-600 mb-4">
            Qual seu nível atual?
          </p>
          
          <div className="space-y-2">
            {INITIAL_LEVELS.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                className={`w-full flex items-start gap-3 p-4 rounded-xl border-2 transition-all ${
                  selectedLevel === level.id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{level.icon}</span>
                <div className="flex-1 text-left">
                  <p className={`font-semibold ${
                    selectedLevel === level.id ? 'text-indigo-700' : 'text-gray-900'
                  }`}>
                    {level.label}
                  </p>
                  <p className="text-sm text-gray-500">{level.description}</p>
                </div>
                {selectedLevel === level.id && (
                  <Check className="w-5 h-5 text-indigo-600" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => onConfirm(selectedLevel)}
            className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
          >
            Começar a Aprender
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="w-full mt-2 py-2 text-gray-500 font-medium hover:text-gray-700 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};
