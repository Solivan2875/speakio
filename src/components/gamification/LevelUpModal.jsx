import React from 'react';
import { Sparkles, Star } from 'lucide-react';

// ============================================
// COMPONENTE: Modal de Level Up
// ============================================
export const LevelUpModal = ({ isOpen, newLevel, rewards, onClose }) => {
  if (!isOpen || !newLevel) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-1 max-w-sm w-full animate-bounceIn">
        <div className="bg-white rounded-xl p-6 text-center">
          {/* Sparkles */}
          <div className="flex justify-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
              LEVEL UP!
            </span>
            <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
          </div>
          
          {/* Level Number */}
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
              <span className="text-4xl font-bold text-white">{newLevel.level}</span>
            </div>
            <div className="absolute -top-2 -right-2">
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            </div>
          </div>
          
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Nível {newLevel.level}
          </h2>
          <p className="text-indigo-600 font-semibold mb-4">{newLevel.title}</p>
          
          {/* Rewards */}
          {rewards && rewards.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-sm font-medium text-gray-500 mb-3">Você desbloqueou:</p>
              <div className="space-y-2">
                {rewards.map((reward, index) => (
                  <div key={index} className="flex items-center justify-center gap-2 text-gray-700">
                    <span>{reward.icon}</span>
                    <span className="text-sm font-medium">{reward.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Button */}
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-all"
          >
            Continuar
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes bounceIn {
          0% { transform: scale(0.5); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-bounceIn { animation: bounceIn 0.5s ease-out; }
        .animate-pulse { animation: pulse 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default LevelUpModal;
