import React, { useState } from 'react';
import { 
  ChevronLeft,
  Plus,
  Flame,
  MessageCircle,
  BookOpen,
  Settings,
  Lock,
  Globe,
  Trash2,
  Info
} from 'lucide-react';
import { getLevelProgress, ACHIEVEMENTS } from '../gamification/GamificationUI';
import { AVAILABLE_LANGUAGES } from './LanguageComponents';

// ============================================
// COMPONENTE: Card de Perfil de Idioma (Resumido)
// ============================================
export const LanguageProfileCard = ({ profile, isActive, onSelect, onPractice, onDelete }) => {
  const levelProgress = getLevelProgress(profile.totalXP);

  return (
    <div 
      className={`bg-white rounded-xl border-2 p-4 transition-all ${
        isActive 
          ? 'border-indigo-500 shadow-lg shadow-indigo-100' 
          : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{profile.flag}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{profile.name}</h3>
            <p className="text-sm text-gray-500">
              Nível {profile.level} - {levelProgress.current.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isActive && (
            <span className="flex items-center gap-1 text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
              <span className="w-2 h-2 bg-indigo-500 rounded-full" />
              Ativo
            </span>
          )}
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm(`Tem certeza que deseja remover o idioma ${profile.name}?${isActive ? ' Ele será substituído como idioma ativo.' : ''}`)) {
                  onDelete(profile.code);
                }
              }}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Remover idioma"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{profile.totalXP} XP</span>
          <span>{levelProgress.next?.xpRequired || 'MAX'} XP</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all"
            style={{ width: `${levelProgress.progress}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-1">
          <Flame className="w-4 h-4 text-orange-500" />
          <span>{profile.streak}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4 text-blue-500" />
          <span>{profile.stats.conversationCount}</span>
        </div>
        <div className="flex items-center gap-1">
          <BookOpen className="w-4 h-4 text-green-500" />
          <span>{profile.stats.wordsLearned}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {!isActive && (
          <button
            onClick={() => onSelect?.(profile.code)}
            className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Selecionar
          </button>
        )}
        <button
          onClick={() => onPractice?.(profile.code)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          Praticar
        </button>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Card Resumo no Dashboard
// ============================================
export const LanguageSummaryCard = ({ profile, onPractice }) => {
  const levelProgress = getLevelProgress(profile.totalXP);

  return (
    <button
      onClick={() => onPractice?.(profile.code)}
      className="bg-white rounded-xl border border-gray-200 p-4 hover:border-indigo-300 hover:shadow-md transition-all text-left"
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">{profile.flag}</span>
        <div>
          <p className="font-semibold text-gray-900">{profile.name}</p>
          <p className="text-xs text-gray-500">Nível {profile.level}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-sm">
        <div className="flex items-center gap-1 text-orange-600">
          <Flame className="w-4 h-4" />
          <span className="font-medium">{profile.streak}</span>
        </div>
        <span className="text-gray-300">•</span>
        <span className="text-gray-500">{profile.stats.conversationCount} conversas</span>
      </div>
      
      <div className="mt-3 w-full bg-gray-100 rounded-full h-1.5">
        <div 
          className="bg-indigo-500 h-1.5 rounded-full"
          style={{ width: `${levelProgress.progress}%` }}
        />
      </div>
    </button>
  );
};

// ============================================
// COMPONENTE: Seção Multi-Idiomas no Dashboard
// ============================================
export const MultiLanguageSection = ({ profiles, activeCode, onPractice, onViewAll, onAddLanguage }) => {
  // Ordenar: ativo primeiro
  const sortedProfiles = [...profiles].sort((a, b) => {
    if (a.code === activeCode) return -1;
    if (b.code === activeCode) return 1;
    return 0;
  });

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Globe className="w-5 h-5 text-indigo-500" />
          Seus Idiomas
        </h3>
        <button
          onClick={onViewAll}
          className="text-sm text-indigo-600 font-medium hover:text-indigo-700"
        >
          Ver todos
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {sortedProfiles.slice(0, 2).map((profile) => (
          <LanguageSummaryCard
            key={profile.code}
            profile={profile}
            onPractice={onPractice}
          />
        ))}
      </div>

      {/* Add Language Button */}
      <button
        onClick={onAddLanguage}
        className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-indigo-300 hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        <span className="font-medium">Adicionar idioma</span>
      </button>
    </div>
  );
};

// ============================================
// COMPONENTE: Tela de Todos os Perfis
// ============================================
export const LanguageProfilesScreen = ({ 
  profiles, 
  activeCode, 
  onBack, 
  onSelectLanguage, 
  onPractice,
  onViewProfile,
  onAddLanguage,
  onDeleteLanguage
}) => {
  const sortedProfiles = [...profiles].sort((a, b) => {
    if (a.code === activeCode) return -1;
    if (b.code === activeCode) return 1;
    return b.totalXP - a.totalXP;
  });

  const availableToAdd = AVAILABLE_LANGUAGES.filter(
    lang => lang.available && !profiles.find(p => p.code === lang.code)
  );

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
            <h1 className="text-lg font-semibold text-gray-900">Meus Idiomas</h1>
            <p className="text-sm text-gray-500">{profiles.length} idiomas ativos</p>
          </div>
          <Globe className="w-6 h-6 text-indigo-500" />
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Idiomas Ativos */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Idiomas Ativos ({profiles.length})
          </h2>
          <div className="space-y-3">
            {sortedProfiles.map((profile) => (
              <div
                key={profile.code}
                onClick={() => onViewProfile?.(profile.code)}
                className="cursor-pointer"
              >
                <LanguageProfileCard
                  profile={profile}
                  isActive={profile.code === activeCode}
                  onSelect={onSelectLanguage}
                  onPractice={onPractice}
                  onDelete={onDeleteLanguage}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Adicionar Novo */}
        {availableToAdd.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Adicionar Novo Idioma
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {availableToAdd.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onAddLanguage?.(lang.code)}
                  className="flex flex-col items-center p-4 bg-white border border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all"
                >
                  <span className="text-3xl mb-2">{lang.flag}</span>
                  <p className="text-sm font-medium text-gray-900">{lang.name}</p>
                  <span className="text-xs text-indigo-600 mt-1">Novo!</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Em Breve */}
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Em Breve
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {AVAILABLE_LANGUAGES.filter(l => !l.available).map((lang) => (
              <div
                key={lang.code}
                className="flex flex-col items-center p-4 bg-gray-50 border border-gray-100 rounded-xl opacity-60"
              >
                <span className="text-3xl mb-2 grayscale">{lang.flag}</span>
                <p className="text-sm text-gray-500">{lang.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
