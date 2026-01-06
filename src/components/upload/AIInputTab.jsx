import { useState } from 'react';
import { 
  Sparkles, 
  Lightbulb,
  Loader2,
  FileText,
  BookOpen,
  MessageSquare,
  List,
  ChevronDown,
  CheckCircle
} from 'lucide-react';

// ============================================
// TEMAS PRÉ-DEFINIDOS
// ============================================
const PREDEFINED_TOPICS = {
  tecnologia: { icon: '💻', label: 'Tecnologia' },
  negocios: { icon: '💼', label: 'Negócios' },
  viagem: { icon: '🌍', label: 'Viagem' },
  saude: { icon: '🏥', label: 'Saúde' },
  educacao: { icon: '📚', label: 'Educação' },
  esportes: { icon: '⚽', label: 'Esportes' },
  entretenimento: { icon: '🎺', label: 'Entretenimento' },
  cultura: { icon: '🎭', label: 'Cultura' },
  ciencia: { icon: '🔬', label: 'Ciência' },
  cotidiano: { icon: '🏠', label: 'Cotidiano' }
};

// ============================================
// CARDS DE SELEÇÃO
// ============================================
const TopicCard = ({ icon, label, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
      selected
        ? 'border-indigo-500 bg-indigo-50'
        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
    }`}
  >
    <span className="text-3xl mb-2">{icon}</span>
    <span className={`text-sm font-medium ${
      selected ? 'text-indigo-700' : 'text-gray-700'
    }`}>
      {label}
    </span>
  </button>
);

const TypeCard = ({ icon: Icon, label, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
      selected
        ? 'border-indigo-500 bg-indigo-50'
        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
    }`}
  >
    <Icon className={`w-8 h-8 mb-2 ${
      selected ? 'text-indigo-600' : 'text-gray-400'
    }`} />
    <span className={`text-sm font-medium ${
      selected ? 'text-indigo-700' : 'text-gray-700'
    }`}>
      {label}
    </span>
  </button>
);

// ============================================
// COMPONENTE PRINCIPAL
// ============================================
export const AIInputTab = ({ language, userLevel, onMaterialGenerated }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [customTopic, setCustomTopic] = useState('');
  const [selectedType, setSelectedType] = useState('article');
  const [selectedDifficulty, setSelectedDifficulty] = useState('intermediate');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);

  const types = [
    { id: 'article', icon: FileText, label: 'Artigo' },
    { id: 'story', icon: BookOpen, label: 'História' },
    { id: 'conversation', icon: MessageSquare, label: 'Conversação' },
    { id: 'vocabulary', icon: List, label: 'Vocabulário' }
  ];

  const difficulties = [
    { id: 'beginner', label: 'Iniciante' },
    { id: 'intermediate', label: 'Intermediário' },
    { id: 'advanced', label: 'Avançado' }
  ];

  const handleGenerate = async () => {
    const topic = selectedTopic || customTopic;
    
    if (!topic) {
      alert('Por favor, selecione um tema ou digite o seu próprio tema.');
      return;
    }

    setIsGenerating(true);

    try {
      // Importar o serviço de geração
      const { materialService } = await import('../../api/openai.js');
      
      const material = await materialService.generateMaterial(
        language,
        selectedDifficulty,
        topic,
        selectedType
      );

      setIsGenerating(false);
      setGeneratedContent(material);
      
      // Notificar componente pai após 1 segundo
      setTimeout(() => {
        onMaterialGenerated(material);
      }, 1000);
    } catch (error) {
      console.error('Erro ao gerar material:', error);
      setIsGenerating(false);
      alert('Erro ao gerar material. Tente novamente.');
    }
  };

  const getTopicLabel = () => {
    if (customTopic.trim()) {
      return customTopic.trim();
    }
    return selectedTopic ? PREDEFINED_TOPICS[selectedTopic].label : '';
  };

  // Se já gerou conteúdo, mostrar preview
  if (generatedContent) {
    return (
      <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              Material Gerado com Sucesso! 🎉
            </h3>
            
            <div className="bg-white rounded-lg p-4 border border-green-200">
              <h4 className="font-semibold text-gray-900 mb-2">
                {generatedContent.title}
              </h4>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">Tipo:</span>
                  <span className="font-medium text-gray-700 capitalize">
                    {generatedContent.materialType}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">Tema:</span>
                  <span className="font-medium text-gray-700">
                    {getTopicLabel()}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">Nível:</span>
                  <span className="font-medium text-gray-700 capitalize">
                    {generatedContent.difficulty}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-green-100 rounded-lg">
              <p className="text-sm text-green-800">
                <Lightbulb className="w-4 h-4 inline mr-2" />
                O material foi gerado automaticamente pela IA baseado nas suas preferências.
                Pratique através dos exercícios disponíveis!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Título e Descrição */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Material Gerado por IA 🤖
        </h2>
        <p className="text-gray-500">
          Escolha um tema, tipo e dificuldade para gerar automaticamente
        </p>
      </div>

      {/* Seleção de Dificuldade */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">
          Nível de Dificuldade
        </h3>
        
        <div className="grid grid-cols-3 gap-3">
          {difficulties.map(diff => (
            <button
              key={diff.id}
              onClick={() => setSelectedDifficulty(diff.id)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-200 ${
                selectedDifficulty === diff.id
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white hover:border-gray-300 text-gray-700'
              }`}
            >
              {selectedDifficulty === diff.id && <CheckCircle className="w-4 h-4" />}
              <span className="font-medium">{diff.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Seleção de Temas */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">
          Escolha um Tema
        </h3>
        
        <div className="grid grid-cols-5 gap-3 mb-4">
          {Object.entries(PREDEFINED_TOPICS).map(([id, topic]) => (
            <TopicCard
              key={id}
              icon={topic.icon}
              label={topic.label}
              selected={selectedTopic === id}
              onClick={() => {
                setSelectedTopic(id);
                setCustomTopic('');
              }}
            />
          ))}
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ou digite seu próprio tema:
          </label>
          <input
            type="text"
            value={customTopic}
            onChange={(e) => {
              setCustomTopic(e.target.value);
              setSelectedTopic(null);
            }}
            placeholder="Ex: A importância da comunicação..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Seleção de Tipo de Material */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">
          Tipo de Material
        </h3>
        
        <div className="grid grid-cols-4 gap-3">
          {types.map(type => (
            <TypeCard
              key={type.id}
              icon={type.icon}
              label={type.label}
              selected={selectedType === type.id}
              onClick={() => setSelectedType(type.id)}
            />
          ))}
        </div>
      </div>

      {/* Botão de Gerar */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating || (!selectedTopic && !customTopic.trim())}
        className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
          isGenerating || (!selectedTopic && !customTopic.trim())
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200'
        }`}
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Gerando Material...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Gerar Material com IA</span>
          </>
        )}
      </button>

      {/* Dicas */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          Dicas para melhores resultados
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Escolha um tema que você tenha interesse ou necessidade</li>
          <li>• Para iniciantes, use temas do cotidiano ou tecnologia</li>
          <li>• Artigos são ótimos para praticar vocabulário e gramática</li>
          <li>• Histórias ajudam na compreensão contextual</li>
          <li>• Conversações simuladas são ideais para praticar fala</li>
          <li>• Vocabulário é perfeito para revisão rápida</li>
        </ul>
      </div>
    </div>
  );
};

export default AIInputTab;
