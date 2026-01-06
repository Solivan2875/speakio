import { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import { GamificationProvider } from './contexts/GamificationContext.jsx';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import WelcomeScreen from './components/onboarding/WelcomeScreen.jsx';
import OnboardingScreen from './components/onboarding/OnboardingScreen.jsx';
import UploadScreen from './components/upload/UploadScreen.jsx';
import ExerciseScreen from './components/exercises/ExerciseScreen.jsx';
import ChatScreen from './components/chat/ChatScreen.jsx';
import FeedbackScreen from './components/feedback/FeedbackScreen.jsx';
import {
  AchievementsScreen
} from './components/gamification/GamificationUI';
import DashboardWithGamification from './components/dashboard/DashboardWithGamification';
import { LoginModal } from './components/auth/LoginModal';

// ============================================
// COMPONENTE PRINCIPAL DO APP (COM AUTH)
// ============================================
function AppContent() {
  const { user, currentScreen, navigateTo, updateUser, setCurrentMaterial, currentMaterial: material } = useApp();
  const { isAuthenticated } = useAuth();

  // Se não autenticado, não renderizar conteúdo
  if (!isAuthenticated) {
    return null;
  }

  // Navegação de telas (verifica tela ANTES de usuário)
  if (currentScreen === 'welcome' && !user) {
    console.log('AppContent: Mostrando WelcomeScreen');
    return <WelcomeScreen onStart={() => {
      console.log('AppContent: Botão Começar Agora clicado, navegando para onboarding');
      navigateTo('onboarding');
    }} />;
  }

  const handleOnboardingComplete = (onboardingData) => {
    const { language, correctionMode } = onboardingData;

    const initialUser = {
      id: `user_${Date.now()}`,
      email: null,
      nativeLanguage: 'pt',
      activeLanguage: language,
      languageProfiles: {
        [language]: {
          code: language,
          isActive: true,
          createdAt: Date.now(),
          level: 1,
          totalXP: 0,
          streak: 0,
          maxStreak: 0,
          lastPracticeDate: null,
          skills: {
            vocabulary: 25 + Math.floor(Math.random() * 15),
            fluency: 25 + Math.floor(Math.random() * 15),
            comprehension: 25 + Math.floor(Math.random() * 15)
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
            correctionMode: correctionMode,
            voiceEnabled: true,
            difficulty: 'auto'
          }
        }
      },
      skipTokens: 2,
      streakFreezes: 1,
      plan: 'trial',
      trialDaysLeft: 3,
      weeklyGoal: { target: 5, completed: 0 },
      createdAt: Date.now()
    };

    updateUser(initialUser);
    navigateTo('dashboard');
  };

  // Wrapper para providers (apenas quando há usuário autenticado)
  const withProviders = (component) => (
    <LanguageProvider user={user} onUpdateUser={updateUser}>
      <GamificationProvider user={user} onUpdateUser={updateUser}>
        {component}
      </GamificationProvider>
    </LanguageProvider>
  );

  // Navegação de telas
  if (currentScreen === 'welcome') {
    return <WelcomeScreen onStart={() => navigateTo('onboarding')} />;
  }

  if (currentScreen === 'onboarding') {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  if (currentScreen === 'dashboard') {
    return withProviders(
      <DashboardWithGamification
        onUploadMaterial={() => navigateTo('upload')}
        onViewAchievements={() => navigateTo('achievements')}
      />
    );
  }

  if (currentScreen === 'achievements') {
    return withProviders(
      <AchievementsScreen
        user={user}
        unlockedAchievements={user?.languageProfiles?.[user?.activeLanguage]?.unlockedAchievements || []}
        onBack={() => navigateTo('dashboard')}
      />
    );
  }

  if (currentScreen === 'upload') {
    return withProviders(
      <UploadScreen
        user={user}
        language={user?.activeLanguage || 'en'}
        userLevel={user?.languageProfiles?.[user.activeLanguage]?.level === 1 ? 'beginner' : 'intermediate'}
        onBack={() => navigateTo('dashboard')}
        onMaterialReady={(m) => { setCurrentMaterial(m); navigateTo('exercises'); }}
        onUpgrade={() => navigateTo('plans')}
      />
    );
  }

  if (currentScreen === 'exercises') {
    // Extrair conteúdo do material de forma mais robusta
    const materialContent = material?.content || material?.title || 'Sample material for language learning practice';
    console.log('🔍 [App] Passando material para ExerciseScreen:', materialContent?.substring(0, 100));

    return withProviders(
      <ExerciseScreen
        material={materialContent}
        language={user?.activeLanguage || 'en'}
        userLevel={user?.languageProfiles?.[user.activeLanguage]?.level === 1 ? 'beginner' : 'intermediate'}
        skipTokens={user?.skipTokens || 2}
        onComplete={(result) => {
          const materialWithResults = { ...material, exerciseResults: result };
          setCurrentMaterial(materialWithResults);
          if (result.skipped) {
            updateUser({ ...user, skipTokens: (user.skipTokens || 2) - 1 });
          }
          navigateTo('chat');
        }}
        onExit={() => navigateTo('dashboard')}
        onUseSkipToken={() => updateUser({ ...user, skipTokens: (user.skipTokens || 2) - 1 })}
      />
    );
  }

  if (currentScreen === 'chat') {
    return withProviders(
      <ChatScreen
        material={material || { title: 'Prática Rápida', content: 'Practice conversation' }}
        language={user?.activeLanguage || 'en'}
        user={user}
        preferences={{
          correctionMode: user?.languageProfiles?.[user.activeLanguage]?.preferences?.correctionMode || 'during',
          nativeLanguage: user?.nativeLanguage || 'pt'
        }}
        onComplete={(chatData) => {
          const materialWithChatData = { ...material, chatData, exerciseResults: material?.exerciseResults };
          setCurrentMaterial(materialWithChatData);

          const updatedProfile = {
            ...user.languageProfiles[user.activeLanguage],
            stats: {
              ...user.languageProfiles[user.activeLanguage].stats,
              totalTimeMinutes: user.languageProfiles[user.activeLanguage].stats.totalTimeMinutes + Math.floor(chatData.duration / 60),
              conversationCount: user.languageProfiles[user.activeLanguage].stats.conversationCount + 1
            }
          };

          updateUser({
            ...user,
            languageProfiles: { ...user.languageProfiles, [user.activeLanguage]: updatedProfile }
          });

          navigateTo('feedback');
        }}
        onExit={() => navigateTo('dashboard')}
        onUpgrade={() => navigateTo('plans')}
      />
    );
  }

  if (currentScreen === 'feedback') {
    const chatData = material?.chatData || { duration: 300, messageCount: 8, corrections: [], material: { title: 'Prática Rápida' } };
    const exerciseResults = material?.exerciseResults || { vocabularyCorrect: 5, comprehensionCorrect: 4 };

    return withProviders(
      <FeedbackScreen
        chatData={chatData}
        exerciseResults={exerciseResults}
        user={user}
        preferences={{
          language: user?.activeLanguage || 'en',
          correctionMode: user?.languageProfiles?.[user.activeLanguage]?.preferences?.correctionMode || 'during',
          nativeLanguage: user?.nativeLanguage || 'pt'
        }}
        onDashboard={() => { setCurrentMaterial(null); navigateTo('dashboard'); }}
        onPracticeMore={() => { setCurrentMaterial(null); navigateTo('upload'); }}
        onUpdateUser={(updatedUser) => updateUser({ ...user, ...updatedUser })}
      />
    );
  }

  if (currentScreen === 'plans') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4">💎 Tela de Planos</p>
          <p className="text-gray-400 mb-4">Será criada na Fase 11</p>
          <button onClick={() => navigateTo('dashboard')} className="text-indigo-600 font-medium">← Voltar ao Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="text-6xl mb-4">🚧</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Em Desenvolvimento</h2>
        <p className="text-gray-600 mb-6">Esta funcionalidade ainda está sendo implementada</p>
        <button onClick={() => navigateTo('dashboard')} className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
          Voltar ao Dashboard
        </button>
      </div>
    </div>
  );
}

// ============================================
// COMPONENTE WRAPPER COM LOGIN MODAL
// ============================================
function AppWithLogin() {
  const { isAuthenticated, showLoginModal, setShowLoginModal, isLoading } = useAuth();

  // Loading inicial
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🗣️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Speakio</h2>
          <p className="text-gray-500">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <AppContent />
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
}

// ============================================
// APP PRINCIPAL (ROOT)
// ============================================
function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppWithLogin />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
