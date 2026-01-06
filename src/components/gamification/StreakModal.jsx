import React from 'react';
import { Flame, X, Check } from 'lucide-react';

// ============================================
// COMPONENTE: Calendário de Streak
// ============================================
const StreakCalendar = ({ streak, weekProgress }) => {
  const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const today = new Date().getDay();

  return (
    <div className="flex justify-center gap-2">
      {daysOfWeek.map((day, index) => {
        const isToday = index === today;
        const isCompleted = weekProgress?.[index] || false;
        const isFuture = index > today;
        
        return (
          <div key={index} className="flex flex-col items-center gap-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              isCompleted 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' 
                : isToday 
                  ? 'bg-orange-100 text-orange-600 ring-2 ring-orange-400 ring-offset-2'
                  : isFuture
                    ? 'bg-gray-100 text-gray-300'
                    : 'bg-gray-200 text-gray-400'
            }`}>
              {isCompleted ? <Check className="w-5 h-5" /> : day}
            </div>
            <span className={`text-xs ${isToday ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>
              {day}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ============================================
// COMPONENTE: Modal de Streak Diário
// ============================================
export const StreakModal = ({ 
  isOpen, 
  streak, 
  weekProgress,
  onStartPractice, 
  onClose 
}) => {
  if (!isOpen) return null;

  const getMessage = () => {
    if (streak === 0) return 'Comece seu streak hoje!';
    if (streak < 3) return 'Ótimo começo! Continue assim!';
    if (streak < 7) return 'Você está indo muito bem!';
    if (streak < 14) return 'Incrível dedicação!';
    if (streak < 30) return 'Você é imparável!';
    return 'Você é uma lenda!';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center animate-bounceIn">
        {/* Ícone */}
        <div className="text-6xl mb-4">
          {streak > 0 ? '🔥' : '💪'}
        </div>
        
        {/* Título */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {streak > 0 ? 'Você está on fire!' : 'Hora de começar!'}
        </h2>
        
        {/* Contador de Streak */}
        {streak > 0 && (
          <div className="mb-4">
            <span className="text-5xl font-bold text-orange-500">{streak}</span>
            <span className="text-lg text-gray-600 ml-2">
              {streak === 1 ? 'dia' : 'dias'} seguidos
            </span>
          </div>
        )}
        
        {/* Calendário da Semana */}
        <div className="mb-6">
          <StreakCalendar streak={streak} weekProgress={weekProgress} />
        </div>
        
        {/* Mensagem */}
        <p className="text-gray-600 mb-6">{getMessage()}</p>
        
        {/* Botões */}
        <button
          onClick={onStartPractice}
          className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
        >
          <Flame className="w-5 h-5" />
          Começar Prática
        </button>
        
        <button
          onClick={onClose}
          className="w-full mt-3 py-2 text-gray-500 font-medium hover:text-gray-700 transition-colors"
        >
          Fechar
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

export default StreakModal;
