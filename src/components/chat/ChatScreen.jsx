import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  BookOpen, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Star,
  X,
  Lightbulb,
  XCircle,
  Ticket,
  Trophy,
  Brain,
  AlertCircle,
  RotateCcw,
  Send,
  Mic,
  MicOff,
  Clock,
  HelpCircle,
  Globe,
  StopCircle,
  Volume2,
  ChevronDown,
  Sparkles,
  Timer,
  Crown,
  Radio,
  Eye,
  EyeOff
} from 'lucide-react';

// ============================================
// CONSTANTES DO CHAT
// ============================================
const PLAN_LIMITS = {
  free: 5 * 60,      // 5 minutos em segundos
  basic: 10 * 60,    // 10 minutos
  plus: 20 * 60,     // 20 minutos
  pro: 30 * 60,      // 30 minutos
  trial: 30 * 60     // Trial tem acesso total
};

const WARNING_TIME = 2 * 60; // Aviso quando restar 2 minutos

// ============================================
// COMPONENTE: Header do Chat
// ============================================
const ChatHeader = ({ 
  language, 
  materialTitle, 
  elapsedTime, 
  timeLimit,
  liveMode,
  onToggleLiveMode,
  onExit 
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const remainingTime = timeLimit - elapsedTime;
  const isLowTime = remainingTime <= WARNING_TIME && remainingTime > 0;
  const languageLabel = language === 'en' ? 'Inglês' : 'Español';

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-2xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={onExit}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="text-center flex-1 mx-4">
            <h1 className="text-sm font-semibold text-gray-900">
              Praticando {languageLabel}
            </h1>
            <p className="text-xs text-gray-500 truncate max-w-[200px] mx-auto">
              {materialTitle}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Botão Live Mode */}
            <button
              onClick={onToggleLiveMode}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                liveMode 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title={liveMode ? 'Modo Live: Correções em tempo real' : 'Modo Normal: Correções no final'}
            >
              {liveMode ? <Radio className="w-3.5 h-3.5" /> : <Radio className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{liveMode ? 'LIVE' : 'Normal'}</span>
              {liveMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>

            {/* Timer */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${
              isLowTime 
                ? 'bg-red-100 text-red-700' 
                : 'bg-gray-100 text-gray-700'
            }`}>
              <Timer className="w-4 h-4" />
              <span>{formatTime(elapsedTime)}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// ============================================
// COMPONENTE: Card de Correção Inline
// ============================================
const CorrectionCard = ({ original, corrected, explanation }) => (
  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 my-2">
    <div className="flex items-start gap-2">
      <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-red-600 line-through text-sm">{original}</span>
          <ArrowRight className="w-3 h-3 text-gray-400" />
          <span className="text-green-700 font-medium text-sm">{corrected}</span>
        </div>
        {explanation && (
          <p className="text-xs text-amber-700 mt-1">{explanation}</p>
        )}
      </div>
    </div>
  </div>
);

// ============================================
// COMPONENTE: Bolha de Mensagem
// ============================================
const MessageBubble = ({ message, isUser, showTime = true }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  if (isUser) {
    return (
      <div className="flex justify-end mb-4">
        <div className="max-w-[80%]">
          <div className="bg-indigo-500 text-white rounded-2xl rounded-br-md px-4 py-3">
            <p className="text-sm leading-relaxed">{message.text}</p>
          </div>
          {showTime && (
            <p className="text-xs text-gray-400 text-right mt-1">
              {formatTime(message.timestamp)}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-[85%]">
        <div className="flex items-start gap-2">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
              {/* Texto antes da correção */}
              {message.textBefore && (
                <p className="text-sm text-gray-800 leading-relaxed">
                  {message.textBefore}
                </p>
              )}
              
              {/* Correção inline */}
              {message.correction && (
                <CorrectionCard
                  original={message.correction.original}
                  corrected={message.correction.corrected}
                  explanation={message.correction.explanation}
                />
              )}
              
              {/* Texto depois da correção ou texto principal */}
              <p className="text-sm text-gray-800 leading-relaxed">
                {message.textAfter || message.text}
              </p>
            </div>
            {showTime && (
              <p className="text-xs text-gray-400 mt-1">
                {formatTime(message.timestamp)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Indicador de Digitação
// ============================================
const TypingIndicator = () => (
  <div className="flex justify-start mb-4">
    <div className="flex items-start gap-2">
      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
        <Sparkles className="w-4 h-4 text-indigo-600" />
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  </div>
);

// ============================================
// COMPONENTE: Sugestões de Tópicos
// ============================================
const TopicSuggestions = ({ language, onSelect }) => {
  const suggestionsEN = [
    "What was the main point of the video?",
    "Can you explain the first tip in more detail?",
    "I have a question about vocabulary...",
    "What did you think about the speaker's advice?"
  ];

  const suggestionsES = [
    "¿Cuál fue el punto principal del video?",
    "¿Puedes explicar el primer consejo con más detalle?",
    "Tengo una pregunta sobre vocabulario...",
    "¿Qué opinas del consejo del orador?"
  ];

  const suggestions = language === 'es' ? suggestionsES : suggestionsEN;
  const title = language === 'es' 
    ? '¿No sabes cómo empezar? Intenta:' 
    : "Not sure how to start? Try:";

  return (
    <div className="px-4 py-6">
      <p className="text-sm text-gray-500 mb-3 text-center">{title}</p>
      <div className="space-y-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelect(suggestion)}
            className="w-full text-left p-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
          >
            "{suggestion}"
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Input do Chat
// ============================================
const ChatInput = ({ 
  value, 
  onChange, 
  onSend, 
  onVoice, 
  isRecording, 
  disabled,
  placeholder 
}) => {
  const inputRef = useRef(null);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && value.trim()) {
      e.preventDefault();
      onSend();
    }
  };

  const handleSend = () => {
    if (value.trim() && !disabled) {
      onSend();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={placeholder}
              disabled={disabled}
              rows={1}
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:bg-gray-50 disabled:text-gray-400"
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
          </div>
          
          {/* Botão de Voz */}
          <button
            onClick={onVoice}
            disabled={disabled}
            className={`p-3 rounded-xl transition-all ${
              isRecording
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } disabled:opacity-50`}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          
          {/* Botão de Enviar */}
          <button
            onClick={handleSend}
            disabled={!value.trim() || disabled}
            className={`p-3 rounded-xl transition-all ${
              value.trim() && !disabled
                ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Botões de Ação do Chat
// ============================================
const ChatActions = ({ onHelp, onEnd, nativeLanguage }) => {
  const flagEmoji = nativeLanguage === 'pt' ? '🇧🇷' : '🇪🇸';
  const helpLabel = nativeLanguage === 'pt' ? 'Ajuda em PT' : 'Ayuda en ES';

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-t border-gray-100">
      <button
        onClick={onHelp}
        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-white rounded-lg transition-all"
      >
        <span>{flagEmoji}</span>
        <span>{helpLabel}</span>
      </button>
      
      <button
        onClick={onEnd}
        className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-all"
      >
        <StopCircle className="w-4 h-4" />
        <span>Encerrar</span>
      </button>
    </div>
  );
};

// ============================================
// COMPONENTE: Modal de Ajuda na Língua Materna
// ============================================
const HelpModal = ({ 
  isOpen, 
  onClose, 
  language, 
  nativeLanguage,
  onSendHelp 
}) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleAsk = () => {
    if (!question.trim()) return;
    
    setIsLoading(true);
    
    // Simular resposta da IA
    setTimeout(() => {
      const helpResponses = {
        en: {
          'como dizer não entendi': {
            phrases: [
              "I didn't understand",
              "Could you repeat that?",
              "What do you mean by...?",
              "Can you explain that differently?"
            ]
          },
          'como pedir para repetir': {
            phrases: [
              "Could you say that again?",
              "Sorry, I missed that",
              "One more time, please?"
            ]
          },
          default: {
            phrases: [
              "I need help with...",
              "How do I say...?",
              "What's the word for...?"
            ]
          }
        },
        es: {
          'como dizer não entendi': {
            phrases: [
              "No entendí",
              "¿Puedes repetir eso?",
              "¿Qué quieres decir con...?",
              "¿Puedes explicar de otra manera?"
            ]
          },
          default: {
            phrases: [
              "Necesito ayuda con...",
              "¿Cómo se dice...?",
              "¿Cuál es la palabra para...?"
            ]
          }
        }
      };

      const langHelp = helpResponses[language] || helpResponses.en;
      const matchedHelp = Object.entries(langHelp).find(([key]) => 
        question.toLowerCase().includes(key)
      );
      
      setResponse(matchedHelp ? matchedHelp[1] : langHelp.default);
      setIsLoading(false);
    }, 800);
  };

  const handleUsePhrase = (phrase) => {
    onSendHelp(phrase);
    onClose();
    setQuestion('');
    setResponse(null);
  };

  const title = nativeLanguage === 'pt' ? 'Ajuda em Português' : 'Ayuda en Español';
  const placeholder = nativeLanguage === 'pt' 
    ? 'Como posso dizer "eu não entendi"?' 
    : '¿Cómo puedo decir "no entendí"?';
  const askButton = nativeLanguage === 'pt' ? 'Perguntar' : 'Preguntar';
  const backButton = nativeLanguage === 'pt' ? 'Voltar para conversa' : 'Volver a la conversación';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-500" />
            <h2 className="font-semibold text-gray-900">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {/* Input de Pergunta */}
          <div className="mb-4">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={placeholder}
              rows={2}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button
              onClick={handleAsk}
              disabled={!question.trim() || isLoading}
              className={`w-full mt-2 py-3 rounded-xl font-semibold transition-all ${
                question.trim() && !isLoading
                  ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              {isLoading ? 'Pensando...' : askButton}
            </button>
          </div>

          {/* Resposta */}
          {response && (
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-start gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <p className="text-sm text-gray-700">
                  {nativeLanguage === 'pt' ? 'Você pode dizer:' : 'Puedes decir:'}
                </p>
              </div>
              
              <div className="space-y-2">
                {response.phrases.map((phrase, index) => (
                  <button
                    key={index}
                    onClick={() => handleUsePhrase(phrase)}
                    className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg text-sm hover:border-indigo-300 hover:bg-indigo-50 transition-all group"
                  >
                    <span className="text-gray-800">"{phrase}"</span>
                    <span className="text-indigo-500 text-xs ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      → Usar
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full py-3 text-gray-600 font-medium hover:text-gray-800 transition-colors"
          >
            {backButton}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
      `}</style>
    </div>
  );
};

// ============================================
// COMPONENTE: Modal de Encerrar Conversa
// ============================================
const EndChatModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  elapsedTime, 
  messageCount 
}) => {
  if (!isOpen) return null;

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs} segundos`;
    if (secs === 0) return `${mins} minuto${mins > 1 ? 's' : ''}`;
    return `${mins} minuto${mins > 1 ? 's' : ''} e ${secs} segundo${secs > 1 ? 's' : ''}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
        <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <StopCircle className="w-7 h-7 text-indigo-600" />
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
          Encerrar conversa?
        </h2>
        
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">Duração:</span>
            <span className="font-medium text-gray-900">{formatDuration(elapsedTime)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Mensagens:</span>
            <span className="font-medium text-gray-900">{messageCount}</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-center text-sm mb-6">
          Ao encerrar, você verá um resumo do seu desempenho e dicas de melhoria.
        </p>
        
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
          >
            Continuar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl font-semibold bg-indigo-500 hover:bg-indigo-600 text-white transition-all"
          >
            Encerrar
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Aviso de Tempo Acabando
// ============================================
const TimeLimitWarning = ({ 
  remainingTime, 
  onUpgrade, 
  onContinue 
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
        <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Timer className="w-7 h-7 text-amber-600" />
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
          Seu tempo está acabando!
        </h2>
        
        <p className="text-gray-600 text-center mb-2">
          Restam <strong className="text-amber-600">{formatTime(remainingTime)}</strong> de conversa no plano Free.
        </p>
        
        <p className="text-gray-500 text-center text-sm mb-6">
          Faça upgrade para continuar conversando sem limites!
        </p>
        
        <div className="flex gap-3">
          <button
            onClick={onContinue}
            className="flex-1 py-3 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
          >
            Continuar
          </button>
          <button
            onClick={onUpgrade}
            className="flex-1 py-3 rounded-xl font-semibold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white transition-all flex items-center justify-center gap-2"
          >
            <Crown className="w-4 h-4" />
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Aviso de Tempo Esgotado
// ============================================
const TimeExpiredModal = ({ onUpgrade, onEnd }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
      <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Timer className="w-7 h-7 text-red-600" />
      </div>
      
      <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
        Tempo esgotado!
      </h2>
      
      <p className="text-gray-600 text-center mb-6">
        Seu tempo de conversa diário no plano Free acabou. 
        Faça upgrade para continuar!
      </p>
      
      <div className="space-y-3">
        <button
          onClick={onUpgrade}
          className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white transition-all flex items-center justify-center gap-2"
        >
          <Crown className="w-4 h-4" />
          Ver Planos Premium
        </button>
        <button
          onClick={onEnd}
          className="w-full py-3 text-gray-500 font-medium hover:text-gray-700 transition-colors"
        >
          Encerrar e ver feedback
        </button>
      </div>
    </div>
  </div>
);

// ============================================
// SIMULADOR DE RESPOSTAS DA IA
// ============================================
const generateAIResponse = (userMessage, language, correctionMode, conversationHistory) => {
  // Em produção, isso seria uma chamada à API
  // Aqui simulamos respostas baseadas no contexto
  
  const responses = {
    en: {
      greetings: [
        {
          text: "Hello! Let's practice English together. What caught your attention most in the material you studied?",
        },
        {
          text: "Hi there! I'm excited to chat with you. What would you like to discuss about the content?",
        }
      ],
      followUp: [
        {
          textBefore: "That's a great point!",
          textAfter: "Can you tell me more about why you think that?",
        },
        {
          textBefore: "Interesting perspective!",
          textAfter: "How does this relate to your own experience learning English?",
        },
        {
          text: "You're making excellent progress! What other aspects of the material would you like to explore?",
        }
      ],
      withCorrection: [
        {
          textBefore: "Good try!",
          correction: {
            original: "was",
            corrected: "were",
            explanation: "Use 'were' with plural subjects like 'tips'"
          },
          textAfter: "Your idea is spot on though! What else did you notice?",
        },
        {
          textBefore: "Nice!",
          correction: {
            original: "more better",
            corrected: "better",
            explanation: "'Better' is already comparative, no need for 'more'"
          },
          textAfter: "Keep going, you're doing great!",
        }
      ]
    },
    es: {
      greetings: [
        {
          text: "¡Hola! Vamos a practicar español juntos. ¿Qué te llamó más la atención del material que estudiaste?",
        }
      ],
      followUp: [
        {
          textBefore: "¡Muy buen punto!",
          textAfter: "¿Puedes contarme más sobre por qué piensas eso?",
        },
        {
          text: "¡Estás progresando muy bien! ¿Qué otros aspectos del material te gustaría explorar?",
        }
      ],
      withCorrection: [
        {
          textBefore: "¡Buen intento!",
          correction: {
            original: "soy tengo",
            corrected: "tengo",
            explanation: "No uses 'soy' con 'tengo', solo 'tengo' es correcto"
          },
          textAfter: "¡Tu idea es excelente! ¿Qué más notaste?",
        }
      ]
    }
  };

  const langResponses = responses[language] || responses.en;
  
  // Primeira mensagem
  if (conversationHistory.length <= 1) {
    return langResponses.greetings[Math.floor(Math.random() * langResponses.greetings.length)];
  }
  
  // Decidir se adiciona correção (50% de chance se modo "durante")
  const shouldCorrect = correctionMode === 'during' && Math.random() > 0.5;
  
  if (shouldCorrect && langResponses.withCorrection.length > 0) {
    return langResponses.withCorrection[Math.floor(Math.random() * langResponses.withCorrection.length)];
  }
  
  return langResponses.followUp[Math.floor(Math.random() * langResponses.followUp.length)];
};

// ============================================
// COMPONENTE PRINCIPAL: Tela de Chat
// ============================================
export const ChatScreen = ({ 
  material, 
  language, 
  user, 
  preferences,
  onComplete, 
  onExit,
  onUpgrade 
}) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [showTimeWarning, setShowTimeWarning] = useState(false);
  const [showTimeExpired, setShowTimeExpired] = useState(false);
  const [hasShownWarning, setHasShownWarning] = useState(false);
  const [liveMode, setLiveMode] = useState(true);
  
  const messagesEndRef = useRef(null);
  const timerRef = useRef(null);

  // Determinar limite de tempo baseado no plano
  const timeLimit = PLAN_LIMITS[user.plan] || PLAN_LIMITS.free;
  const remainingTime = timeLimit - elapsedTime;
  const isTimeExpired = remainingTime <= 0;

  // Timer da conversa
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setElapsedTime(prev => {
        const newTime = prev + 1;
        
        // Verificar se deve mostrar aviso (apenas para plano free)
        if (user.plan === 'free' && !hasShownWarning) {
          const remaining = timeLimit - newTime;
          if (remaining <= WARNING_TIME && remaining > 0) {
            setShowTimeWarning(true);
            setHasShownWarning(true);
          }
        }
        
        // Verificar se tempo esgotou
        if (newTime >= timeLimit && user.plan === 'free') {
          setShowTimeExpired(true);
          clearInterval(timerRef.current);
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timeLimit, user.plan, hasShownWarning]);

  // Scroll automático para última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Mensagem inicial da IA
  useEffect(() => {
    const initialMessage = {
      id: Date.now(),
      sender: 'ai',
      text: language === 'en'
        ? `Hello! I've reviewed the material "${material.title}". What would you like to discuss or practice?`
        : `¡Hola! He revisado el material "${material.title}". ¿Qué te gustaría discutir o practicar?`,
      timestamp: Date.now()
    };
    
    setIsTyping(true);
    setTimeout(() => {
      setMessages([initialMessage]);
      setIsTyping(false);
    }, 1500);
  }, [material, language]);

  // Enviar mensagem
  const handleSendMessage = () => {
    if (!inputValue.trim() || isTyping || isTimeExpired) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputValue.trim(),
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simular resposta da IA - respeitando o modo Live
    setTimeout(() => {
      const aiResponse = generateAIResponse(
        inputValue, 
        language, 
        liveMode ? 'during' : 'after',
        messages
      );
      
      const aiMessage = {
        id: Date.now(),
        sender: 'ai',
        ...aiResponse,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  // Usar sugestão de tópico
  const handleSelectTopic = (topic) => {
    setInputValue(topic);
  };

  // Usar frase do modal de ajuda
  const handleUseHelpPhrase = (phrase) => {
    setInputValue(phrase);
  };

  // Toggle gravação de voz
  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    
    if (!isRecording) {
      // Simular gravação de voz
      setTimeout(() => {
        setIsRecording(false);
        setInputValue(language === 'en' 
          ? "I think this is very interesting" 
          : "Creo que esto es muy interesante"
        );
      }, 2000);
    }
  };

  // Encerrar conversa
  const handleEndChat = () => {
    setShowEndModal(false);
    clearInterval(timerRef.current);
    
    // Coletar dados da conversa para o feedback
    const userMessages = messages.filter(m => m.sender === 'user');
    const corrections = messages.filter(m => m.correction).map(m => m.correction);
    
    // Calcular pontuação baseada nas correções
    const score = Math.max(0, Math.min(100, 100 - (corrections.length * 5)));
    
    const chatData = {
      duration: elapsedTime,
      messageCount: userMessages.length,
      totalMessages: messages.length,
      corrections: corrections,
      score: score,
      messages: messages,
      material: material,
      userMessages: userMessages,
      liveMode: liveMode
    };
    
    console.log('Dados do chat enviados para feedback:', chatData);
    console.log('Correções encontradas:', corrections.length);
    console.log('Pontuação calculada:', score);
    onComplete(chatData);
  };

  // Sair sem encerrar (voltar)
  const handleExit = () => {
    clearInterval(timerRef.current);
    onExit();
  };

  // Continuar após aviso de tempo
  const handleContinueAfterWarning = () => {
    setShowTimeWarning(false);
  };

  // Encerrar após tempo expirado
  const handleTimeExpiredEnd = () => {
    setShowTimeExpired(false);
    handleEndChat();
  };

  const placeholder = language === 'en' 
    ? 'Type your message in English...' 
    : 'Escribe tu mensaje en español...';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <ChatHeader
        language={language}
        materialTitle={material.title}
        elapsedTime={elapsedTime}
        timeLimit={timeLimit}
        liveMode={liveMode}
        onToggleLiveMode={() => setLiveMode(!liveMode)}
        onExit={() => setShowEndModal(true)}
      />

      {/* Área de Mensagens */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 py-4">
          {/* Sugestões (apenas se não tem mensagens do usuário) */}
          {messages.filter(m => m.sender === 'user').length === 0 && !isTyping && messages.length > 0 && (
            <TopicSuggestions 
              language={language} 
              onSelect={handleSelectTopic} 
            />
          )}

          {/* Mensagens */}
          {messages.map(message => (
            <MessageBubble
              key={message.id}
              message={message}
              isUser={message.sender === 'user'}
            />
          ))}

          {/* Indicador de Digitação */}
          {isTyping && <TypingIndicator />}

          {/* Referência para scroll */}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Ações do Chat */}
      <ChatActions
        onHelp={() => setShowHelpModal(true)}
        onEnd={() => setShowEndModal(true)}
        nativeLanguage={preferences.nativeLanguage}
      />

      {/* Input */}
      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSendMessage}
        onVoice={handleVoiceToggle}
        isRecording={isRecording}
        disabled={isTyping || isTimeExpired}
        placeholder={placeholder}
      />

      {/* Modais */}
      <HelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        language={language}
        nativeLanguage={preferences.nativeLanguage}
        onSendHelp={handleUseHelpPhrase}
      />

      <EndChatModal
        isOpen={showEndModal}
        onClose={() => setShowEndModal(false)}
        onConfirm={handleEndChat}
        elapsedTime={elapsedTime}
        messageCount={messages.length}
      />

      {showTimeWarning && (
        <TimeLimitWarning
          remainingTime={remainingTime}
          onUpgrade={onUpgrade}
          onContinue={handleContinueAfterWarning}
        />
      )}

      {showTimeExpired && (
        <TimeExpiredModal
          onUpgrade={onUpgrade}
          onEnd={handleTimeExpiredEnd}
        />
      )}

      {/* CSS para animações */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-bounce { animation: bounce 0.6s infinite; }
      `}</style>
    </div>
  );
};

export default ChatScreen;
