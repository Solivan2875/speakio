import { ChevronRight } from 'lucide-react';
import { useApp } from '../../contexts/AppContext.jsx';

// ============================================
// COMPONENTE: Tela de Boas-vindas
// ============================================
const WelcomeScreen = ({ onStart }) => {
  const handleClick = () => {
    console.log('WelcomeScreen: Botão clicado!');
    console.log('WelcomeScreen: onStart existe?', typeof onStart);
    if (onStart) {
      console.log('WelcomeScreen: Chamando onStart()');
      onStart();
    } else {
      console.log('WelcomeScreen: onStart não existe!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="mb-8 animate-bounce">
          <div className="text-8xl">🗣️</div>
        </div>

        {/* Título */}
        <h1 className="text-5xl font-bold text-white mb-3">
          Speakio
        </h1>

        {/* Subtítulo */}
        <p className="text-xl text-white/90 mb-8">
          Aprenda Idiomas Conversando
        </p>

        {/* Descrição */}
        <p className="text-white/80 mb-12 leading-relaxed">
          Domine novos idiomas através de conversas naturais com inteligência artificial.
          Pratique onde e quando quiser, no seu próprio ritmo.
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="text-3xl mb-2">🤖</div>
            <p className="text-white text-sm font-medium">IA Conversacional</p>
            <p className="text-white/70 text-xs mt-1">Chat natural</p>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-white text-sm font-medium">Materiais Diversos</p>
            <p className="text-white/70 text-xs mt-1">YouTube, PDF, texto</p>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-white text-sm font-medium">Feedback Detalhado</p>
            <p className="text-white/70 text-xs mt-1">Melhora contínua</p>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-white text-sm font-medium">Gamificação</p>
            <p className="text-white/70 text-xs mt-1">Aprenda brincando</p>
          </div>
        </div>

        {/* Botão de Início */}
        <button
          onClick={handleClick}
          className="w-full bg-white text-indigo-600 hover:bg-indigo-50 font-semibold py-4 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
          type="button"
        >
          Começar Agora
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Texto pequeno */}
        <p className="text-white/60 text-sm mt-6">
          Gratuito para começar • Sem cartão de crédito
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
