import React from 'react';
import { Flame, X } from 'lucide-react';

// ============================================
// COMPONENTE: Modal de Streak Perdido
// ============================================
export const StreakLostModal = ({ 
  isOpen, 
  previousStreak,
  hasFreeze,
  onUseFreeze,
  onRestart, 
  onClose 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center animate-fadeIn">
        {/* Ícone */}
        <div className="text-6xl mb-4">😢</div>
        
        {/* Título */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Ops! Streak perdido
        </h2>
        
        {/* Streak anterior */}
        <p className="text-gray-600 mb-4">
          Você tinha <strong className="text-orange-500">{previousStreak} dias</strong> seguidos
        </p>
        
        {/* Mensagem motivacional */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <p className="text-gray-700">
            Não desanime! Grandes conquistas começam com um único passo. Vamos recomeçar?
          </p>
        </div>
        
        {/* Botão principal */}
        <button
          onClick={onRestart}
          className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
        >
          <Flame className="w-5 h-5" />
          Recomeçar meu streak
        </button>
        
        {/* Opção de Freeze */}
        <div className="mt-4 p-3 bg-blue-50 rounded-xl flex items-center gap-2">
          <span className="text-2xl">🧊</span>
          <div className="flex-1 text-left">
            <p className="text-sm text-blue-800">
              {hasFreeze 
                ? 'Use um Streak Freeze para recuperar!' 
                : 'Streak Freeze indisponível'}
            </p>
          </div>
          {hasFreeze && (
            <button
              onClick={onUseFreeze}
              className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Usar
            </button>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default StreakLostModal;
