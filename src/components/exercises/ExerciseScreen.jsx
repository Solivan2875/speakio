import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  BookOpen,
  CheckCircle,
  ArrowRight,
  Star,
  X,
  Lightbulb,
  XCircle,
  Ticket,
  Trophy,
  Brain,
  AlertCircle,
  RotateCcw,
  Loader2
} from 'lucide-react';
import { exerciseService } from '../../api/openai.js';

// ============================================
// SISTEMA DE PONTUAÇÃO
// ============================================
const POINTS = {
  correct: 10,
  correctWithHint: 5,
  incorrect: 0
};

// ============================================
// GERADOR DE EXERCÍCIOS COM IA
// ============================================
const generateExercises = async (material, language, userLevel = 'beginner') => {
  console.log('🚀 [ExerciseScreen] generateExercises chamado');
  console.log('📄 [ExerciseScreen] Material:', material?.substring(0, 100));
  console.log('🌐 [ExerciseScreen] Language:', language);
  console.log('📊 [ExerciseScreen] UserLevel:', userLevel);
  
  // Mapear nível do usuário para dificuldade
  const difficultyMap = {
    beginner: 1,
    elementary: 1,
    intermediate: 2,
    upperIntermediate: 2,
    advanced: 3,
    mastery: 3
  };
  const difficulty = difficultyMap[userLevel] || 1;
  console.log('📈 [ExerciseScreen] Difficulty:', difficulty);

  try {
    console.log('🔍 [ExerciseScreen] Chamando generateComprehensionExercise...');
    // Exercícios gerados pela IA baseados no material
    const comprehensionExercises = await exerciseService.generateComprehensionExercise(
      material, 
      language, 
      difficulty,
      2 // quantidade
    );
    console.log('✅ [ExerciseScreen] Comprehension exercises gerados:', comprehensionExercises);

    console.log('🔍 [ExerciseScreen] Chamando generateVocabularyExercise...');
    const vocabularyExercises = await exerciseService.generateVocabularyExercise(
      material,
      language,
      difficulty,
      3 // quantidade
    );
    console.log('✅ [ExerciseScreen] Vocabulary exercises gerados:', vocabularyExercises);

    const aiExercises = [
      ...comprehensionExercises.map((e, i) => ({
        id: `ai-comprehension-${i}`,
        type: e.type || 'multiple_choice',
        category: 'comprehension',
        categoryLabel: 'Compreensão',
        difficulty,
        question: e.question,
        options: e.options || [],
        correctIndex: e.correctIndex || 0,
        correctAnswers: e.correctAnswers || [],
        statement: e.statement || '',
        correctAnswer: e.correctAnswer !== undefined ? e.correctAnswer : true,
        hint: e.hint,
        explanation: e.explanation || 'Exercise based on material content.',
        points: POINTS.correct
      })),
      ...vocabularyExercises.map((e, i) => ({
        id: `ai-vocabulary-${i}`,
        type: e.type || 'fill_blank',
        category: 'vocabulary',
        categoryLabel: 'Vocabulário',
        difficulty,
        question: e.question || 'Complete the sentence:',
        options: e.options || [],
        correctIndex: e.correctIndex || 0,
        correctAnswers: e.correctAnswers || [],
        sentence: e.sentence || '',
        words: e.words || [],
        correctOrder: e.correctOrder || [],
        hint: e.hint,
        explanation: e.explanation || 'Exercise based on material content.',
        points: POINTS.correct
      }))
    ];

    // Embaralhar e retornar
    return aiExercises.sort(() => Math.random() - 0.5);
  } catch (error) {
    console.error('Erro ao gerar exercícios com IA:', error);
    
    // Exercícios de fallback em caso de erro
    return getFallbackExercises(language, difficulty);
  }
};

// ============================================
// EXERCÍCIOS DE FALLBACK
// ============================================
const getFallbackExercises = (language, difficulty) => {
  const fallbackExercises = [
    // MÚLTIPLA ESCOLHA - Compreensão
    {
      id: 'fallback-1',
      type: 'multiple_choice',
      category: 'comprehension',
      categoryLabel: 'Compreensão',
      difficulty: 1,
      question: 'Based on the material, what is the main topic?',
      options: [
        'Cooking techniques',
        'Language learning strategies',
        'Travel destinations',
        'Technology trends'
      ],
      correctIndex: 1,
      explanation: 'The material focuses on effective strategies for learning languages.',
      points: POINTS.correct
    },
    // COMPLETAR FRASE - Vocabulário (Nível 1)
    {
      id: 2,
      type: 'fill_blank',
      category: 'vocabulary',
      categoryLabel: 'Vocabulário',
      difficulty: 1,
      question: 'Complete the sentence:',
      sentence: 'I _______ to the gym every morning.',
      correctAnswers: ['go', 'Go', 'GO'],
      hint: 'Simple present tense, first person',
      explanation: 'We use "go" with "I" in simple present for habitual actions.',
      points: POINTS.correct
    },
    // VERDADEIRO OU FALSO - Compreensão (Nível 1)
    {
      id: 3,
      type: 'true_false',
      category: 'comprehension',
      categoryLabel: 'Compreensão',
      difficulty: 1,
      question: 'Based on the material, evaluate this statement:',
      statement: 'The author suggests that practicing conversation regularly is the most effective way to improve.',
      correctAnswer: true,
      explanation: 'The material emphasizes that regular conversation practice is key to improvement.',
      points: POINTS.correct
    },
    // MÚLTIPLA ESCOLHA - Vocabulário (Nível 2)
    {
      id: 4,
      type: 'multiple_choice',
      category: 'vocabulary',
      categoryLabel: 'Vocabulário',
      difficulty: 2,
      question: 'What does "fluent" mean?',
      options: [
        'Unable to speak',
        'Speaking with difficulty',
        'Able to speak smoothly and easily',
        'Speaking very loudly'
      ],
      correctIndex: 2,
      hint: 'Think about water flowing smoothly',
      explanation: '"Fluent" means being able to speak a language smoothly and easily.',
      points: POINTS.correct
    },
    // ORDENAR PALAVRAS - Vocabulário (Nível 2)
    {
      id: 5,
      type: 'word_order',
      category: 'vocabulary',
      categoryLabel: 'Vocabulário',
      difficulty: 2,
      question: 'Put the words in the correct order to form a sentence:',
      words: ['been', 'I', 'have', 'studying', 'English'],
      correctOrder: ['I', 'have', 'been', 'studying', 'English'],
      hint: 'Start with the subject (who is doing the action)',
      explanation: 'The correct sentence is "I have been studying English" - Present Perfect Continuous.',
      points: POINTS.correct
    }
  ];

  // Exercícios em Espanhol
  const exercisesES = [
    // MÚLTIPLA ESCOLHA - Compreensão (Nível 1)
    {
      id: 1,
      type: 'multiple_choice',
      category: 'comprehension',
      categoryLabel: 'Comprensión',
      difficulty: 1,
      question: '¿Cuál es el tema principal del material?',
      options: [
        'Cómo cocinar comida italiana',
        'Consejos para aprender español más rápido',
        'La historia de internet',
        'Destinos de viaje en Europa'
      ],
      correctIndex: 1,
      explanation: 'El material se enfoca en estrategias efectivas para aprender español de manera más eficiente.',
      points: POINTS.correct
    },
    // COMPLETAR FRASE - Vocabulário (Nível 1)
    {
      id: 2,
      type: 'fill_blank',
      category: 'vocabulary',
      categoryLabel: 'Vocabulario',
      difficulty: 1,
      question: 'Completa la oración:',
      sentence: 'Yo _______ al gimnasio cada mañana.',
      correctAnswers: ['voy', 'Voy', 'VOY'],
      hint: 'Presente simple, primera persona del verbo "ir"',
      explanation: 'Usamos "voy" con "yo" en el presente simple para acciones habituales.',
      points: POINTS.correct
    },
    // VERDADEIRO OU FALSO - Compreensão (Nível 1)
    {
      id: 3,
      type: 'true_false',
      category: 'comprehension',
      categoryLabel: 'Comprensión',
      difficulty: 1,
      question: 'Basado en el material, evalúa esta afirmación:',
      statement: 'El autor sugiere que practicar conversación regularmente es la forma más efectiva de mejorar.',
      correctAnswer: true,
      explanation: 'El material enfatiza que la práctica regular de conversación es clave para mejorar.',
      points: POINTS.correct
    },
    // MÚLTIPLA ESCOLHA - Vocabulário (Nível 2)
    {
      id: 4,
      type: 'multiple_choice',
      category: 'vocabulary',
      categoryLabel: 'Vocabulario',
      difficulty: 2,
      question: '¿Qué significa "fluido"?',
      options: [
        'Incapaz de hablar',
        'Hablar con dificultad',
        'Capaz de hablar con facilidad y naturalidad',
        'Hablar muy alto'
      ],
      correctIndex: 2,
      hint: 'Piensa en el agua fluyendo suavemente',
      explanation: '"Fluido" significa poder hablar un idioma de manera suave y natural.',
      points: POINTS.correct
    },
    // ORDENAR PALAVRAS - Vocabulário (Nível 2)
    {
      id: 5,
      type: 'word_order',
      category: 'vocabulary',
      categoryLabel: 'Vocabulario',
      difficulty: 2,
      question: 'Ordena las palabras para formar una oración correcta:',
      words: ['estudiando', 'He', 'español', 'estado'],
      correctOrder: ['He', 'estado', 'estudiando', 'español'],
      hint: 'Empieza con el verbo auxiliar',
      explanation: 'La oración correcta es "He estado estudiando español" - Pretérito Perfecto Compuesto.',
      points: POINTS.correct
    }
  ];

  // Selecionar exercícios baseado no idioma
  const allExercises = language === 'es' ? exercisesES : exercisesEN;
  
  // Filtrar exercícios apropriados para o nível (permite 1 acima)
  let selectedExercises = allExercises.filter(e => e.difficulty <= difficulty + 1);
  
  // Garantir variedade de tipos
  const types = ['multiple_choice', 'fill_blank', 'true_false', 'word_order'];
  let finalExercises = [];
  
  // Pegar pelo menos um de cada tipo (se disponível)
  types.forEach(type => {
    const ofType = selectedExercises.filter(e => e.type === type);
    if (ofType.length > 0 && finalExercises.length < 5) {
      finalExercises.push(ofType[0]);
      selectedExercises = selectedExercises.filter(e => e.id !== ofType[0].id);
    }
  });
  
  // Completar até 5 exercícios com os restantes
  while (finalExercises.length < 5 && selectedExercises.length > 0) {
    finalExercises.push(selectedExercises.shift());
  }

  // Embaralhar ordem dos exercícios
  return finalExercises.sort(() => Math.random() - 0.5);
};

// ============================================
// COMPONENTE: Header do Exercício
// ============================================
const ExerciseHeader = ({ currentExercise, totalExercises, points, onExit }) => {
  const progress = ((currentExercise) / totalExercises) * 100;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onExit}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
          <span className="text-sm font-medium text-gray-600">
            Exercício {currentExercise} de {totalExercises}
          </span>
          <div className="flex items-center gap-1 text-amber-600">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="text-sm font-semibold">{points}</span>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-indigo-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </header>
  );
};

// ============================================
// COMPONENTE: Badge de Categoria
// ============================================
const CategoryBadge = ({ type, label }) => {
  const config = {
    comprehension: { icon: Brain, color: 'bg-blue-100 text-blue-700' },
    vocabulary: { icon: BookOpen, color: 'bg-amber-100 text-amber-700' }
  };
  const { icon: Icon, color } = config[type] || config.vocabulary;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${color}`}>
      <Icon className="w-4 h-4" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

// ============================================
// COMPONENTE: Botão de Dica
// ============================================
const HintButton = ({ hint, used, onUse }) => {
  const [showHint, setShowHint] = useState(false);

  const handleClick = () => {
    if (!used) onUse();
    setShowHint(true);
  };

  if (showHint) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mt-4">
        <div className="flex items-start gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800">Dica</p>
            <p className="text-sm text-amber-700">{hint}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 text-amber-600 hover:text-amber-700 text-sm mt-4"
    >
      <Lightbulb className="w-4 h-4" />
      <span>Mostrar dica (-5 pontos)</span>
    </button>
  );
};

// ============================================
// COMPONENTE: Botão de Opção (Múltipla Escolha)
// ============================================
const OptionButton = ({ text, selected, correct, incorrect, disabled, onClick }) => {
  let className = 'w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ';
  
  if (correct) {
    className += 'border-green-500 bg-green-50 text-green-800';
  } else if (incorrect) {
    className += 'border-red-500 bg-red-50 text-red-800';
  } else if (selected) {
    className += 'border-indigo-500 bg-indigo-50 text-indigo-800';
  } else if (disabled) {
    className += 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed';
  } else {
    className += 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 cursor-pointer';
  }

  return (
    <button onClick={onClick} disabled={disabled} className={className}>
      <span className="font-medium">{text}</span>
    </button>
  );
};

// ============================================
// COMPONENTE: Botão Verdadeiro/Falso
// ============================================
const TrueFalseButton = ({ value, label, selected, correct, incorrect, disabled, onClick }) => {
  let className = 'flex-1 p-6 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ';
  
  if (correct) {
    className += 'border-green-500 bg-green-50';
  } else if (incorrect) {
    className += 'border-red-500 bg-red-50';
  } else if (selected) {
    className += 'border-indigo-500 bg-indigo-50';
  } else if (disabled) {
    className += 'border-gray-200 bg-gray-50 cursor-not-allowed';
  } else {
    className += 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 cursor-pointer';
  }

  const iconColor = correct ? 'text-green-600' : incorrect ? 'text-red-600' : selected ? 'text-indigo-600' : 'text-gray-400';
  const textColor = correct ? 'text-green-800' : incorrect ? 'text-red-800' : selected ? 'text-indigo-800' : 'text-gray-700';

  return (
    <button onClick={onClick} disabled={disabled} className={className}>
      {value ? (
        <CheckCircle className={`w-8 h-8 ${iconColor}`} />
      ) : (
        <XCircle className={`w-8 h-8 ${iconColor}`} />
      )}
      <span className={`font-semibold ${textColor}`}>{label}</span>
    </button>
  );
};

// ============================================
// COMPONENTE: Palavra Clicável (Ordenar)
// ============================================
const DraggableWord = ({ word, index, isInAnswer, onClick, disabled }) => (
  <button
    onClick={() => !disabled && onClick(word, index)}
    disabled={disabled}
    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
      disabled 
        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
        : isInAnswer
          ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
          : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer'
    }`}
  >
    {word}
  </button>
);

// ============================================
// EXERCÍCIO: Múltipla Escolha
// ============================================
const MultipleChoiceExercise = ({ exercise, onAnswer, disabled }) => {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [usedHint, setUsedHint] = useState(false);

  const handleSelect = (index) => {
    if (disabled || showResult) return;
    setSelected(index);
  };

  const handleVerify = () => {
    if (selected === null) return;
    setShowResult(true);
    const isCorrect = selected === exercise.correctIndex;
    const points = isCorrect ? (usedHint ? POINTS.correctWithHint : POINTS.correct) : POINTS.incorrect;
    onAnswer(isCorrect, points);
  };

  return (
    <div>
      <p className="text-lg text-gray-900 font-medium mb-6">{exercise.question}</p>
      
      <div className="space-y-3 mb-6">
        {exercise.options.map((option, index) => (
          <OptionButton
            key={index}
            text={option}
            selected={selected === index && !showResult}
            correct={showResult && index === exercise.correctIndex}
            incorrect={showResult && selected === index && index !== exercise.correctIndex}
            disabled={showResult}
            onClick={() => handleSelect(index)}
          />
        ))}
      </div>

      {!showResult && exercise.hint && (
        <HintButton hint={exercise.hint} used={usedHint} onUse={() => setUsedHint(true)} />
      )}

      {!showResult && (
        <button
          onClick={handleVerify}
          disabled={selected === null}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 mt-4 ${
            selected !== null
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Verificar Resposta
        </button>
      )}
    </div>
  );
};

// ============================================
// EXERCÍCIO: Completar Frase
// ============================================
const FillBlankExercise = ({ exercise, onAnswer, disabled }) => {
  const [answer, setAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [usedHint, setUsedHint] = useState(false);

  const handleVerify = () => {
    if (!answer.trim()) return;
    setShowResult(true);
    const isCorrect = exercise.correctAnswers.includes(answer.trim());
    const points = isCorrect ? (usedHint ? POINTS.correctWithHint : POINTS.correct) : POINTS.incorrect;
    onAnswer(isCorrect, points);
  };

  const renderSentence = () => {
    const parts = exercise.sentence.split('_______');
    const isCorrect = exercise.correctAnswers.includes(answer.trim());
    
    return (
      <p className="text-lg text-gray-900 mb-6">
        {parts[0]}
        <span className={`inline-block min-w-[100px] border-b-2 mx-1 px-2 ${
          showResult 
            ? isCorrect ? 'border-green-500 text-green-700' : 'border-red-500 text-red-700'
            : 'border-indigo-500'
        }`}>
          {answer || '______'}
        </span>
        {parts[1]}
      </p>
    );
  };

  return (
    <div>
      <p className="text-gray-600 mb-4">{exercise.question}</p>
      {renderSentence()}
      
      <input
        type="text"
        value={answer}
        onChange={(e) => !showResult && setAnswer(e.target.value)}
        disabled={showResult}
        placeholder="Digite sua resposta..."
        className={`w-full px-4 py-3 border-2 rounded-xl text-lg transition-all ${
          showResult
            ? exercise.correctAnswers.includes(answer.trim())
              ? 'border-green-500 bg-green-50'
              : 'border-red-500 bg-red-50'
            : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
        }`}
        onKeyPress={(e) => e.key === 'Enter' && !showResult && handleVerify()}
      />

      {showResult && !exercise.correctAnswers.includes(answer.trim()) && (
        <p className="text-sm text-red-600 mt-2">
          Resposta correta: <strong>{exercise.correctAnswers[0]}</strong>
        </p>
      )}

      {!showResult && exercise.hint && (
        <HintButton hint={exercise.hint} used={usedHint} onUse={() => setUsedHint(true)} />
      )}

      {!showResult && (
        <button
          onClick={handleVerify}
          disabled={!answer.trim()}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 mt-4 ${
            answer.trim()
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Verificar Resposta
        </button>
      )}
    </div>
  );
};

// ============================================
// EXERCÍCIO: Verdadeiro ou Falso
// ============================================
const TrueFalseExercise = ({ exercise, onAnswer, disabled }) => {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (value) => {
    if (disabled || showResult) return;
    setSelected(value);
  };

  const handleVerify = () => {
    if (selected === null) return;
    setShowResult(true);
    const isCorrect = selected === exercise.correctAnswer;
    onAnswer(isCorrect, isCorrect ? POINTS.correct : POINTS.incorrect);
  };

  const trueLabel = exercise.categoryLabel === 'Comprensión' ? 'Verdadero' : 'Verdadeiro';
  const falseLabel = 'Falso';

  return (
    <div>
      <p className="text-gray-600 mb-4">{exercise.question}</p>
      
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <p className="text-lg text-gray-900 font-medium italic">"{exercise.statement}"</p>
      </div>
      
      <div className="flex gap-4 mb-6">
        <TrueFalseButton
          value={true}
          label={trueLabel}
          selected={selected === true && !showResult}
          correct={showResult && exercise.correctAnswer === true}
          incorrect={showResult && selected === true && exercise.correctAnswer !== true}
          disabled={showResult}
          onClick={() => handleSelect(true)}
        />
        <TrueFalseButton
          value={false}
          label={falseLabel}
          selected={selected === false && !showResult}
          correct={showResult && exercise.correctAnswer === false}
          incorrect={showResult && selected === false && exercise.correctAnswer !== false}
          disabled={showResult}
          onClick={() => handleSelect(false)}
        />
      </div>

      {!showResult && (
        <button
          onClick={handleVerify}
          disabled={selected === null}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 ${
            selected !== null
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Verificar Resposta
        </button>
      )}
    </div>
  );
};

// ============================================
// EXERCÍCIO: Ordenar Palavras
// ============================================
const WordOrderExercise = ({ exercise, onAnswer, disabled }) => {
  const [availableWords, setAvailableWords] = useState(
    [...exercise.words].sort(() => Math.random() - 0.5)
  );
  const [answerWords, setAnswerWords] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [usedHint, setUsedHint] = useState(false);

  const handleAddWord = (word, index) => {
    if (showResult) return;
    setAnswerWords([...answerWords, word]);
    setAvailableWords(availableWords.filter((_, i) => i !== index));
  };

  const handleRemoveWord = (word, index) => {
    if (showResult) return;
    setAvailableWords([...availableWords, word]);
    setAnswerWords(answerWords.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    setAvailableWords([...exercise.words].sort(() => Math.random() - 0.5));
    setAnswerWords([]);
  };

  const handleVerify = () => {
    if (answerWords.length !== exercise.correctOrder.length) return;
    setShowResult(true);
    const isCorrect = answerWords.join(' ') === exercise.correctOrder.join(' ');
    const points = isCorrect ? (usedHint ? POINTS.correctWithHint : POINTS.correct) : POINTS.incorrect;
    onAnswer(isCorrect, points);
  };

  const isCorrect = showResult && answerWords.join(' ') === exercise.correctOrder.join(' ');

  return (
    <div>
      <p className="text-lg text-gray-900 font-medium mb-6">{exercise.question}</p>
      
      {/* Palavras disponíveis */}
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">Palavras disponíveis:</p>
        <div className="flex flex-wrap gap-2 min-h-[50px] p-3 bg-gray-50 rounded-xl">
          {availableWords.map((word, index) => (
            <DraggableWord
              key={`available-${index}`}
              word={word}
              index={index}
              isInAnswer={false}
              onClick={handleAddWord}
              disabled={showResult}
            />
          ))}
          {availableWords.length === 0 && (
            <span className="text-gray-400 text-sm">Todas as palavras foram usadas</span>
          )}
        </div>
      </div>

      {/* Área de resposta */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-gray-500">Sua resposta:</p>
          {answerWords.length > 0 && !showResult && (
            <button
              onClick={handleReset}
              className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" />
              Resetar
            </button>
          )}
        </div>
        <div className={`flex flex-wrap gap-2 min-h-[60px] p-3 rounded-xl border-2 transition-all ${
          showResult
            ? isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
            : 'border-gray-200 bg-white'
        }`}>
          {answerWords.map((word, index) => (
            <DraggableWord
              key={`answer-${index}`}
              word={word}
              index={index}
              isInAnswer={true}
              onClick={handleRemoveWord}
              disabled={showResult}
            />
          ))}
          {answerWords.length === 0 && (
            <span className="text-gray-400 text-sm">Clique nas palavras acima para formar a frase</span>
          )}
        </div>
      </div>

      {showResult && !isCorrect && (
        <p className="text-sm text-red-600 mb-4">
          Resposta correta: <strong>{exercise.correctOrder.join(' ')}</strong>
        </p>
      )}

      {!showResult && exercise.hint && (
        <HintButton hint={exercise.hint} used={usedHint} onUse={() => setUsedHint(true)} />
      )}

      {!showResult && (
        <button
          onClick={handleVerify}
          disabled={answerWords.length !== exercise.correctOrder.length}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 mt-4 ${
            answerWords.length === exercise.correctOrder.length
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Verificar Resposta
        </button>
      )}
    </div>
  );
};

// ============================================
// COMPONENTE: Card de Feedback
// ============================================
const FeedbackCard = ({ isCorrect, explanation, points, onContinue, isLast }) => (
  <div className={`rounded-xl p-5 mb-6 animate-fadeIn ${
    isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
  }`}>
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        isCorrect ? 'bg-green-100' : 'bg-red-100'
      }`}>
        {isCorrect ? (
          <CheckCircle className="w-6 h-6 text-green-600" />
        ) : (
          <XCircle className="w-6 h-6 text-red-600" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className={`font-semibold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {isCorrect ? 'Correto!' : 'Não foi dessa vez'}
          </h3>
          {isCorrect && points > 0 && (
            <span className="text-sm bg-green-200 text-green-800 px-2 py-0.5 rounded-full">
              +{points} pontos
            </span>
          )}
        </div>
        <p className={`mt-2 text-sm ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
          {explanation}
        </p>
      </div>
    </div>
    
    <button
      onClick={onContinue}
      className={`w-full mt-4 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
        isCorrect
          ? 'bg-green-500 hover:bg-green-600 text-white'
          : 'bg-red-500 hover:bg-red-600 text-white'
      }`}
    >
      {isLast ? 'Ver Resultado' : 'Próximo Exercício'}
      <ArrowRight className="w-5 h-5" />
    </button>
  </div>
);

// ============================================
// COMPONENTE: Seção de Skip Token
// ============================================
const SkipTokenSection = ({ tokens, onSkip }) => {
  if (tokens <= 0) return null;

  return (
    <div className="border-t border-gray-200 pt-4 mt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-600">
          <Ticket className="w-5 h-5 text-indigo-500" />
          <span className="text-sm">Você tem <strong>{tokens}</strong> token{tokens > 1 ? 's' : ''}</span>
        </div>
        <button
          onClick={onSkip}
          className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
        >
          Pular e ir para conversa →
        </button>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE: Modal de Skip
// ============================================
const SkipModal = ({ tokens, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
      <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Ticket className="w-7 h-7 text-indigo-600" />
      </div>
      
      <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
        Usar Token de Skip?
      </h2>
      
      <p className="text-gray-600 text-center mb-6">
        Você tem <strong>{tokens}</strong> token{tokens > 1 ? 's' : ''} disponíve{tokens > 1 ? 'is' : 'l'}.
        <br />
        Ao usar 1 token, você irá direto para a conversa.
      </p>
      
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
        >
          Cancelar
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl font-semibold bg-indigo-500 hover:bg-indigo-600 text-white transition-all"
        >
          Usar Token
        </button>
      </div>
    </div>
  </div>
);

// ============================================
// COMPONENTE: Modal de Saída
// ============================================
const ExitModal = ({ onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
      <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-7 h-7 text-red-600" />
      </div>
      
      <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
        Sair dos exercícios?
      </h2>
      
      <p className="text-gray-600 text-center mb-6">
        Seu progresso será perdido e você terá que recomeçar.
      </p>
      
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
        >
          Continuar
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl font-semibold bg-red-500 hover:bg-red-600 text-white transition-all"
        >
          Sair
        </button>
      </div>
    </div>
  </div>
);

// ============================================
// COMPONENTE: Tela de Conclusão
// ============================================
const ExerciseComplete = ({ results, exercises, totalPoints, onStartChat }) => {
  const totalCorrect = results.filter(r => r.correct).length;
  const totalExercises = exercises.length;
  const percentage = Math.round((totalCorrect / totalExercises) * 100);

  // Calcular por categoria
  const comprehensionResults = results.filter((r, i) => exercises[i].category === 'comprehension');
  const vocabularyResults = results.filter((r, i) => exercises[i].category === 'vocabulary');
  
  const comprehensionCorrect = comprehensionResults.filter(r => r.correct).length;
  const vocabularyCorrect = vocabularyResults.filter(r => r.correct).length;

  const getEmoji = () => {
    if (percentage >= 80) return '🎉';
    if (percentage >= 60) return '👍';
    return '💪';
  };

  const getMessage = () => {
    if (percentage >= 80) return 'Excelente! Você está bem preparado!';
    if (percentage >= 60) return 'Bom trabalho! Vamos praticar!';
    return 'Continue praticando, você vai melhorar!';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md text-center animate-fadeIn">
        <div className="text-6xl mb-4">{getEmoji()}</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Exercícios Completos!</h1>
        <p className="text-gray-600 mb-8">{getMessage()}</p>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          {/* Pontuação Principal */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
              <Trophy className="w-8 h-8 text-indigo-600" />
            </div>
            <div className="text-left">
              <p className="text-3xl font-bold text-gray-900">{totalCorrect}/{totalExercises}</p>
              <p className="text-gray-500">corretas ({percentage}%)</p>
            </div>
          </div>

          {/* Pontos */}
          <div className="bg-amber-50 rounded-xl p-3 mb-6 flex items-center justify-center gap-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span className="font-semibold text-amber-700">+{totalPoints} pontos</span>
          </div>

          {/* Por Categoria */}
          <div className="space-y-4">
            {comprehensionResults.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-blue-500" />
                    Compreensão
                  </span>
                  <span className="text-sm text-gray-500">{comprehensionCorrect}/{comprehensionResults.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${(comprehensionCorrect / comprehensionResults.length) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {vocabularyResults.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-500" />
                    Vocabulário
                  </span>
                  <span className="text-sm text-gray-500">{vocabularyCorrect}/{vocabularyResults.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-amber-500 h-2 rounded-full transition-all"
                    style={{ width: `${(vocabularyCorrect / vocabularyResults.length) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-gray-600 mb-6">Você está pronto para conversar sobre o material!</p>

        <button
          onClick={onStartChat}
          className="w-full py-4 rounded-xl font-semibold bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200 transition-all duration-200 flex items-center justify-center gap-2"
        >
          Iniciar Conversa com IA
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE PRINCIPAL: Tela de Exercícios
// ============================================
export const ExerciseScreen = ({ material, language, userLevel, skipTokens, onComplete, onExit, onUseSkipToken }) => {
  const [exercises, setExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentResult, setCurrentResult] = useState(null);
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Carregar exercícios assincronamente com a IA
  useEffect(() => {
    const loadExercises = async () => {
      setIsLoading(true);
      try {
        const generatedExercises = await generateExercises(material, language, userLevel);
        setExercises(generatedExercises);
        setIsLoading(false);
      } catch (error) {
        console.error('Erro ao carregar exercícios:', error);
        setIsLoading(false);
      }
    };

    loadExercises();
  }, [material, language, userLevel]);

  const currentExercise = exercises[currentIndex];
  const isLastExercise = currentIndex === exercises.length - 1;

  // Tela de loading enquanto a IA gera exercícios
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-indigo-500 animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Gerando Exercícios</h2>
          <p className="text-gray-600 mb-2">A IA está analisando o material...</p>
          <p className="text-sm text-gray-500">Isso pode levar alguns segundos</p>
          
          <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-200 max-w-md">
            <p className="text-sm text-indigo-800">
              💡 <strong>Dica:</strong> Se tiver uma chave da OpenAI no arquivo <code className="bg-indigo-100 px-1 rounded">.env</code>, os exercícios serão personalizados para o seu material.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Verificar se não há exercícios disponíveis
  if (exercises.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="text-center max-w-md">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Erro ao Carregar Exercícios</h2>
          <p className="text-gray-600 mb-6">
            Não foi possível gerar os exercícios. Por favor, tente novamente ou verifique sua conexão.
          </p>
          <button
            onClick={onExit}
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-8 rounded-xl transition-colors"
          >
            Voltar ao Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleAnswer = (isCorrect, points) => {
    const result = { exerciseId: currentExercise.id, correct: isCorrect, points };
    setCurrentResult(result);
    setResults([...results, result]);
    setTotalPoints(totalPoints + points);
    setShowFeedback(true);
  };

  const handleContinue = () => {
    if (isLastExercise) {
      setIsComplete(true);
    } else {
      setCurrentIndex(currentIndex + 1);
      setShowFeedback(false);
      setCurrentResult(null);
    }
  };

  const handleSkipConfirm = () => {
    setShowSkipModal(false);
    onUseSkipToken();
    onComplete({ skipped: true, results, totalPoints });
  };

  const handleExitConfirm = () => {
    setShowExitModal(false);
    onExit();
  };

  // Renderizar tipo de exercício correto
  const renderExercise = () => {
    const props = { exercise: currentExercise, onAnswer: handleAnswer, disabled: showFeedback };

    switch (currentExercise.type) {
      case 'multiple_choice':
        return <MultipleChoiceExercise {...props} />;
      case 'fill_blank':
        return <FillBlankExercise {...props} />;
      case 'true_false':
        return <TrueFalseExercise {...props} />;
      case 'word_order':
        return <WordOrderExercise {...props} />;
      default:
        return <MultipleChoiceExercise {...props} />;
    }
  };

  // Tela de conclusão
  if (isComplete) {
    return (
      <ExerciseComplete
        results={results}
        exercises={exercises}
        totalPoints={totalPoints}
        onStartChat={() => onComplete({ skipped: false, results, totalPoints })}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>

      <ExerciseHeader
        currentExercise={currentIndex + 1}
        totalExercises={exercises.length}
        points={totalPoints}
        onExit={() => setShowExitModal(true)}
      />

      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-4">
          <CategoryBadge type={currentExercise.category} label={currentExercise.categoryLabel} />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
          {renderExercise()}
        </div>

        {showFeedback && currentResult && (
          <FeedbackCard
            isCorrect={currentResult.correct}
            explanation={currentExercise.explanation}
            points={currentResult.points}
            onContinue={handleContinue}
            isLast={isLastExercise}
          />
        )}

        {!showFeedback && (
          <SkipTokenSection tokens={skipTokens} onSkip={() => setShowSkipModal(true)} />
        )}
      </main>

      {showSkipModal && (
        <SkipModal
          tokens={skipTokens}
          onConfirm={handleSkipConfirm}
          onCancel={() => setShowSkipModal(false)}
        />
      )}

      {showExitModal && (
        <ExitModal
          onConfirm={handleExitConfirm}
          onCancel={() => setShowExitModal(false)}
        />
      )}
    </div>
  );
};

export default ExerciseScreen;
