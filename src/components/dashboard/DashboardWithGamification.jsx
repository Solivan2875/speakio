import React from 'react';
import { Upload, Trophy, Star, Flame, MessageCircle } from 'lucide-react';
import { useGamification } from '../../contexts/GamificationContext';
import { useApp } from '../../contexts/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  LevelCard, 
  StreakSection, 
  DailyChallengeCard,
  getDailyChallenge
} from '../gamification/GamificationUI';
import { 
  LanguageSelector,
  AddLanguageModal,
  SetupLanguageModal
} from '../language/LanguageComponents';
import { 
  MultiLanguageSection,
  LanguageProfilesScreen
} from '../language/LanguageScreens';
import {
  LanguageProfileDetail
} from '../language/LanguageDetail';

// ============================================
// COMPONENTE: Dashboard com Gamificação
// ============================================
export const DashboardWithGamification = ({ onUploadMaterial, onViewAchievements }) => {
  const { user } = useApp();
  const gamification = useGamification();
  const languageContext = useLanguage();
  
  const [currentScreen, setCurrentScreen] = React.useState('dashboard');
  const [selectedProfileCode, setSelectedProfileCode] = React.useState(null);
  
  const activeLanguageProfile = user?.languageProfiles?.[user?.activeLanguage];
  const skills = activeLanguageProfile?.skills || {
    vocabulary: 25,
    fluency: 25,
    comprehension: 25
  };

  const handlePracticeLanguage = (languageCode) => {
    languageContext.switchLanguage(languageCode);
    onUploadMaterial();
  };

  // Handlers para navegação
  const handleViewAllLanguages = () => setCurrentScreen('languages');
  const handleViewProfile = (languageCode) => {
    setSelectedProfileCode(languageCode);
    setCurrentScreen('profileDetail');
  };
  const handleBack = () => setCurrentScreen('dashboard');

  // Renderiza a tela correta
  if (currentScreen === 'languages') {
    return (
      <LanguageProfilesScreen
        profiles={languageContext.profilesList}
        activeCode={user?.activeLanguage || ''}
        onBack={handleBack}
        onSelectLanguage={(code) => {
          languageContext.switchLanguage(code);
          handleBack();
        }}
        onPractice={handlePracticeLanguage}
        onViewProfile={handleViewProfile}
        onAddLanguage={(code) => languageContext.startAddLanguageFlow(code)}
        onDeleteLanguage={(code) => languageContext.removeLanguage(code)}
      />
    );
  }

  if (currentScreen === 'profileDetail' && selectedProfileCode) {
    const profile = user?.languageProfiles?.[selectedProfileCode];
    if (!profile) return null;

    return (
      <LanguageProfileDetail
        profile={profile}
        onBack={handleViewAllLanguages}
        onPractice={() => handlePracticeLanguage(selectedProfileCode)}
        onViewAchievements={onViewAchievements}
        onUpdateSettings={(settings) => {
          languageContext.updateProfile(selectedProfileCode, { preferences: settings });
        }}
      />
    );
  }

  // Dashboard principal
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">🗣️</span>
              <span className="font-bold text-xl text-indigo-600">Speakio</span>
            </div>
            
            {/* Language Selector */}
            <LanguageSelector />
            
            {/* Stats */}
            <div className="flex items-center gap-3">
              {/* Streak Badge */}
              <button 
                onClick={() => gamification.showStreakModal()}
                className="flex items-center gap-1 bg-orange-100 text-orange-600 px-3 py-1.5 rounded-full hover:bg-orange-200 transition-colors"
              >
                <Flame className="w-4 h-4" />
                <span className="font-semibold">{activeLanguageProfile?.streak || 0}</span>
              </button>
              
              {/* XP Badge */}
              <button
                onClick={() => handleViewProfile(user?.activeLanguage)}
                className="flex items-center gap-1 bg-indigo-100 text-indigo-600 px-3 py-1.5 rounded-full hover:bg-indigo-200 transition-colors"
              >
                <Star className="w-4 h-4" />
                <span className="font-semibold">{activeLanguageProfile?.totalXP || 0}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Multi-Language Section */}
        <MultiLanguageSection
          profiles={languageContext.profilesList || []}
          activeCode={user?.activeLanguage || ''}
          onPractice={handlePracticeLanguage}
          onViewAll={handleViewAllLanguages}
          onAddLanguage={() => languageContext.showAddLanguageModal()}
        />
        
        {/* Level Card */}
        <LevelCard totalXP={activeLanguageProfile?.totalXP || 0} />
        
        {/* Streak Section */}
        <StreakSection
          streak={activeLanguageProfile?.streak || 0}
          maxStreak={activeLanguageProfile?.maxStreak || 0}
          weekProgress={gamification.weekProgress}
          onViewDetails={() => gamification.showStreakModal()}
        />
        
        {/* Daily Challenge */}
        <DailyChallengeCard
          challenge={getDailyChallenge()}
          completed={user?.dailyChallengeCompleted || false}
        />
        
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onUploadMaterial}
            className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl p-4 text-left transition-all hover:shadow-lg hover:shadow-indigo-200"
          >
            <Upload className="w-6 h-6 mb-2" />
            <p className="font-semibold">Enviar Material</p>
            <p className="text-sm text-indigo-200">YouTube, PDF, texto</p>
          </button>
          
          <button
            onClick={onViewAchievements}
            className="bg-white border border-gray-200 hover:border-gray-300 rounded-xl p-4 text-left transition-all hover:shadow-md"
          >
            <Trophy className="w-6 h-6 mb-2 text-yellow-500" />
            <p className="font-semibold text-gray-900">Conquistas</p>
            <p className="text-sm text-gray-500">
              {activeLanguageProfile?.unlockedAchievements?.length || 0}/{19} desbloqueadas
            </p>
          </button>
        </div>
      </div>

      {/* Modais */}
      <AddLanguageModal
        isOpen={languageContext.showAddLanguageModalState}
        availableLanguages={languageContext.availableToAdd}
        onSelectLanguage={(code) => languageContext.startAddLanguageFlow(code)}
        onClose={languageContext.hideAddLanguageModal}
      />
      
      <SetupLanguageModal
        isOpen={languageContext.showSetupLanguageModalState}
        language={languageContext.selectedNewLanguage}
        onConfirm={languageContext.confirmAddLanguage}
        onClose={languageContext.cancelAddLanguage}
      />
    </div>
  );
};

export default DashboardWithGamification;
