import React from 'react';
import { X } from 'lucide-react';

// ============================================
// COMPONENTE: Modal de Recompensa
// ============================================
export const RewardModal = ({ isOpen, reward, onClose }) => {
  if (!isOpen || !reward) return null;

  const getRewardContent = () => {
    switch (reward.type) {
      case 'skip':
        return {
          icon: '🎫',
          title: `+${reward.amount} Token${reward.amount > 1 ? 's' : ''} de Skip`,
          description: 'Use para pular exercícios e ir direto para a conversa!'
        };
      case 'badge':
        return {
          icon: '🏆',
          title: 'Nova Badge Desbloqueada!',
          description: reward.name || 'Você ganhou uma nova conquista!'
        };
      case 'title':
        return {
          icon: '👑',
          title: 'Novo Título Desbloqueado!',
          description: reward.name || 'Você ganhou um título especial!'
        };
      case 'xp':
        return {
          icon: '⭐',
          title: `+${reward.amount} XP Bônus`,
          description: 'Continue praticando para ganhar mais!'
        };
      default:
        return {
          icon: '🎁',
          title: 'Recompensa!',
          description: 'Você ganhou algo especial!'
        };
    }
  };

  const content = getRewardContent();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center animate-bounceIn">
        {/* Header */}
        <div className="text-4xl mb-2">🎁</div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Recompensa Desbloqueada!
        </h2>
        
        {/* Reward Box */}
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-6 mb-6">
          <div className="text-5xl mb-3">{content.icon}</div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">{content.title}</h3>
          <p className="text-sm text-gray-600">{content.description}</p>
        </div>
        
        {/* Reason (if streak) */}
        {reward.reason && (
          <p className="text-sm text-gray-500 mb-4">{reward.reason}</p>
        )}
        
        {/* Button */}
        <button
          onClick={onClose}
          className="w-full py-3 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white rounded-xl font-semibold transition-all"
        >
          Incrível! 🎉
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

export default RewardModal;
