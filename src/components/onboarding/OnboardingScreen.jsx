import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { AVAILABLE_LANGUAGES, CORRECTION_MODES } from '../../utils/constants.jsx';
import { createEmptyProfile } from '../../utils/helpers.jsx';

// ============================================
// COMPONENTE: Tela de Onboarding
// ============================================
const OnboardingScreen = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedCorrection, setSelectedCorrection] = useState('during');

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else {
      // Finalizar onboarding
      const onboardingData = {
        language: selectedLanguage,
        correctionMode: selectedCorrection
      };
      onComplete(onboardingData);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          {step === 2 && (
            <button
              onClick={handleBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-2"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
          )}
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-gray-900">
              {step === 1 ? 'Escolha seu idioma' : 'Configure seu aprendizado'}
            </h1>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            <div className={`h-2 flex-1 rounded-full transition-colors ${
              step >= 1 ? 'bg-indigo-500' : 'bg-gray-200'
            }`} />
            <div className={`h-2 flex-1 rounded-full transition-colors ${
              step >= 2 ? 'bg-indigo-500' : 'bg-gray-200'
            }`} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {step === 1 ? (
            <Step1
              selectedLanguage={selectedLanguage}
              onSelectLanguage={setSelectedLanguage}
            />
          ) : (
            <Step2
              selectedCorrection={selectedCorrection}
              onSelectCorrection={setSelectedCorrection}
            />
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handleNext}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            {step === 1 ? 'Continuar' : 'Começar a Aprender'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
};

// ============================================
// STEP 1: Seleção de Idioma
// ============================================
const Step1 = ({ selectedLanguage, onSelectLanguage }) => {
  const availableLanguages = AVAILABLE_LANGUAGES.filter(lang => lang.available);

  return (
    <div>
      <p className="text-gray-600 mb-6">
        Selecione o idioma que você deseja aprender. Você pode adicionar mais idiomas depois.
      </p>

      <div className="space-y-3">
        {availableLanguages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onSelectLanguage(lang.code)}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center gap-4 ${
              selectedLanguage === lang.code
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            <span className="text-3xl">{lang.flag}</span>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{lang.name}</p>
              <p className="text-sm text-gray-500">{lang.nativeName}</p>
            </div>
            {selectedLanguage === lang.code && (
              <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================
// STEP 2: Modo de Correção
// ============================================
const Step2 = ({ selectedCorrection, onSelectCorrection }) => {
  return (
    <div>
      <p className="text-gray-600 mb-6">
        Como você gostaria de receber correções durante suas conversas?
      </p>

      <div className="space-y-4">
        {CORRECTION_MODES.map((mode) => (
          <button
            key={mode.value}
            onClick={() => onSelectCorrection(mode.value)}
            className={`w-full p-5 rounded-xl border-2 transition-all text-left ${
              selectedCorrection === mode.value
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                selectedCorrection === mode.value
                  ? 'border-indigo-500 bg-indigo-500'
                  : 'border-gray-300'
              }`}>
                {selectedCorrection === mode.value && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">{mode.label}</p>
                <p className="text-sm text-gray-500">{mode.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <p className="text-sm text-blue-900">
          <strong className="font-semibold">💡 Dica:</strong> Você pode alterar essa configuração a qualquer momento nas preferências do idioma.
        </p>
      </div>
    </div>
  );
};

export default OnboardingScreen;
