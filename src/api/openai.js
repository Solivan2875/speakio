import OpenAI from 'openai';

// ============================================
// CONFIGURAÇÃO DA OPENAI
// ============================================
const config = {
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  models: {
    chat: 'gpt-3.5-turbo',
    exercises: 'gpt-4o-mini',
    feedback: 'gpt-4o-mini'
  },
  maxTokens: {
    chat: 500,
    exercise: 500,
    feedback: 300
  },
  temperature: 0.7
};

// Inicializar cliente (apenas no navegador para desenvolvimento)
let openai = null;

try {
  if (config.apiKey && config.apiKey !== 'sua_chave_aqui') {
    openai = new OpenAI({
      apiKey: config.apiKey,
      dangerouslyAllowBrowser: true // Apenas para desenvolvimento!
    });
  }
} catch (error) {
  console.warn('OpenAI não configurada:', error.message);
}

// ============================================
// SERVICE: Chat Conversacional
// ============================================
export const chatService = {
  /**
   * Gera uma resposta da IA para o chat
   */
  generateResponse: async (messages, language, context) => {
    if (!openai) {
      return getFallbackResponse(messages, language);
    }

    try {
      const systemPrompt = buildChatSystemPrompt(language, context);
      const allMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }))
      ];

      const response = await openai.chat.completions.create({
        model: config.models.chat,
        messages: allMessages,
        max_tokens: config.maxTokens.chat,
        temperature: config.temperature,
        stream: false // Implementar streaming depois
      });

      const assistantMessage = response.choices[0].message.content;
      
      // Detectar erros gramaticais (simulado por enquanto)
      const detectedErrors = await detectErrors(messages[messages.length - 1].text, language);

      return {
        text: assistantMessage,
        detectedErrors: detectedErrors,
        tokensUsed: response.usage?.total_tokens || 0,
        model: config.models.chat
      };
    } catch (error) {
      console.error('Erro na API OpenAI:', error);
      return getFallbackResponse(messages, language);
    }
  },

  /**
   * Gera sugestões de tópicos de conversa
   */
  generateSuggestions: async (material, language, count = 3) => {
    if (!openai) {
      return getDefaultSuggestions(language);
    }

    try {
      const prompt = material
        ? `Baseado neste material: "${material.substring(0, 200)}..." gere ${count} tópicos de conversa em ${language} para praticar.`
        : `Gere ${count} tópicos de conversa em ${language} para praticar o idioma.`;

      const response = await openai.chat.completions.create({
        model: config.models.chat,
        messages: [
          { role: 'system', content: 'Você é um assistente de aprendizado de idiomas. Gere tópicos interessantes de conversa.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 150,
        temperature: 0.8
      });

      const suggestions = response.choices[0].message.content
        .split('\n')
        .filter(s => s.trim())
        .slice(0, count);

      return suggestions.length > 0 ? suggestions : getDefaultSuggestions(language);
    } catch (error) {
      console.error('Erro ao gerar sugestões:', error);
      return getDefaultSuggestions(language);
    }
  }
};

// ============================================
// SERVICE: Exercícios
// ============================================
export const exerciseService = {
  /**
   * Gera exercícios de vocabulário
   */
  generateVocabularyExercise: async (material, language, difficulty, count = 3) => {
    console.log('🔍 [DEBUG] generateVocabularyExercise chamado');
    console.log('📄 [DEBUG] Material:', material?.substring(0, 100));
    console.log('🌐 [DEBUG] Language:', language);
    console.log('📊 [DEBUG] Difficulty:', difficulty);
    console.log('🔑 [DEBUG] OpenAI configurada:', !!openai);

    if (!openai) {
      console.warn('⚠️ [DEBUG] OpenAI não configurada, usando fallback');
      return getFallbackVocabularyExercises(language, count);
    }

    try {
      const exerciseTypes = ['fill_blank', 'multiple_choice', 'word_order'];
      const exercises = [];

      for (let i = 0; i < count; i++) {
        const type = exerciseTypes[Math.floor(Math.random() * exerciseTypes.length)];
        
        let prompt = '';
        console.log(`🎯 [DEBUG] Gerando exercício ${i + 1}/${count} do tipo: ${type}`);
        if (type === 'fill_blank') {
          prompt = `Baseado neste material em ${language}: "${material.substring(0, 500)}..." \n\nGere 1 exercício de completar frase com lacuna para testar vocabulário.\n\nFormato JSON: {\n  "type": "fill_blank",\n  "question": "Complete a frase:",\n  "sentence": "Frase com _______ lacuna",\n  "correctAnswers": ["resposta1", "resposta2"],\n  "hint": "Dica curta",\n  "explanation": "Explicação curta"\n}`;
        } else if (type === 'multiple_choice') {
          prompt = `Baseado neste material em ${language}: "${material.substring(0, 500)}..." \n\nGere 1 pergunta de múltipla escolha sobre vocabulário do material.\n\nFormato JSON: {\n  "type": "multiple_choice",\n  "question": "Pergunta?",\n  "options": ["A", "B", "C", "D"],\n  "correctIndex": 0,\n  "hint": "Dica curta",\n  "explanation": "Explicação curta"\n}`;
        } else if (type === 'word_order') {
          prompt = `Baseado neste material em ${language}: "${material.substring(0, 500)}..." \n\nGere 1 exercício de ordenar palavras com uma frase do material.\n\nFormato JSON: {\n  "type": "word_order",\n  "question": "Ordene as palavras:",\n  "words": ["palavra1", "palavra2", "palavra3", "palavra4"],\n  "correctOrder": ["ordem", "correta", "da", "frase"],\n  "hint": "Dica curta",\n  "explanation": "Explicação curta"\n}`;
        }

        const response = await openai.chat.completions.create({
          model: config.models.exercises,
          messages: [
            { role: 'system', content: 'Você é um professor de idiomas. Gere exercícios em formato JSON válido.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: config.maxTokens.exercise,
          temperature: 0.7
        });

        const content = response.choices[0].message.content;
        const exercise = JSON.parse(content);
        exercises.push(exercise);
      }

      return exercises;
    } catch (error) {
      console.error('Erro ao gerar exercício de vocabulário:', error);
      return getFallbackVocabularyExercises(language, count);
    }
  },

  /**
   * Gera exercícios de compreensão
   */
  generateComprehensionExercise: async (material, language, difficulty, count = 2) => {
    if (!openai) {
      return getFallbackComprehensionExercises(language, count);
    }

    try {
      const exerciseTypes = ['multiple_choice', 'true_false'];
      const exercises = [];

      for (let i = 0; i < count; i++) {
        const type = exerciseTypes[Math.floor(Math.random() * exerciseTypes.length)];
        
        let prompt = '';
        if (type === 'multiple_choice') {
          prompt = `Baseado neste material em ${language}: "${material.substring(0, 500)}..." \n\nGere 1 pergunta de múltipla escolha para testar compreensão.\n\nFormato JSON: {\n  "type": "multiple_choice",\n  "question": "Pergunta?",\n  "options": ["A", "B", "C", "D"],\n  "correctIndex": 0,\n  "hint": "Dica curta",\n  "explanation": "Explicação curta"\n}`;
        } else if (type === 'true_false') {
          prompt = `Baseado neste material em ${language}: "${material.substring(0, 500)}..." \n\nGere 1 afirmação para avaliar (Verdadeiro ou Falso) sobre o conteúdo.\n\nFormato JSON: {\n  "type": "true_false",\n  "question": "Avalie esta afirmação:",\n  "statement": "Afirmação baseada no material",\n  "correctAnswer": true,\n  "hint": "Dica curta",\n  "explanation": "Explicação curta"\n}`;
        }

        const response = await openai.chat.completions.create({
          model: config.models.exercises,
          messages: [
            { role: 'system', content: 'Você é um professor de idiomas. Gere exercícios em formato JSON válido.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: config.maxTokens.exercise,
          temperature: 0.7
        });

        const content = response.choices[0].message.content;
        const exercise = JSON.parse(content);
        exercises.push(exercise);
      }

      return exercises;
    } catch (error) {
      console.error('Erro ao gerar exercício de compreensão:', error);
      return getFallbackComprehensionExercises(language, count);
    }
  }
};

// ============================================
// SERVICE: Feedback
// ============================================
export const feedbackService = {
  /**
   * Gera feedback detalhado da conversa
   */
  generateFeedback: async (chatData, language) => {
    if (!openai) {
      return getFallbackFeedback(language);
    }

    try {
      const { messages, corrections, score } = chatData;
      
      const prompt = `Analise esta conversa em ${language} e gere feedback:\n\nConversa:\n${messages.map(m => `${m.sender === 'user' ? 'Usuário' : 'IA'}: ${m.text}`).join('\n')}\n\nCorreções: ${corrections.length}\nPontuação: ${score}/100\n\nForneça:\n1. 3 pontos fortes\n2. 3 áreas para melhorar\n3. 1 dica específica\n\nResponda em português.`;

      const response = await openai.chat.completions.create({
        model: config.models.feedback,
        messages: [
          { role: 'system', content: 'Você é um professor de idiomas experiente. Dê feedback construtivo em português.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: config.maxTokens.feedback,
        temperature: 0.7
      });

      const feedback = response.choices[0].message.content;
      return parseFeedback(feedback);
    } catch (error) {
      console.error('Erro ao gerar feedback:', error);
      return getFallbackFeedback(language);
    }
  }
};

// ============================================
// HELPERS INTERNOS
// ============================================

function buildChatSystemPrompt(language, context) {
  const languageNames = {
    en: 'inglês',
    es: 'espanhol'
  };

  return `Você é um tutor de ${languageNames[language] || language} amigável e encorajador.

Contexto do usuário:
- Nível: ${context?.level || 'intermediário'}
- Material estudado: ${context?.material ? 'Sim' : 'Não'}
- Modo de correção: ${context?.correctionMode || 'durante a conversa'}

Regras:
1. Seja paciente e positivo
2. Use vocabulário apropriado para o nível
3. Faça perguntas de acompanhamento para manter a conversa
4. Se o usuário cometer erros graves, corrija gentilmente
5. Responda em ${language} sempre
6. Mantenha respostas concisas (1-2 frases)`;
}

async function detectErrors(userMessage, language) {
  // Simulação - na implementação real, usaríamos a API para detectar erros
  const errors = [];
  
  // Erros comuns (simulação)
  if (userMessage.toLowerCase().includes('no have')) {
    errors.push({
      original: 'no have',
      correction: "don't have",
      explanation: "Em inglês, usamos 'don't have' para negar 'have'",
      type: 'grammar'
    });
  }
  
  if (userMessage.toLowerCase().includes('is good?')) {
    errors.push({
      original: 'is good?',
      correction: "is it good?",
      explanation: "Em perguntas, precisamos do sujeito 'it' antes do verbo",
      type: 'grammar'
    });
  }
  
  return errors;
}

function getFallbackResponse(messages, language) {
  const fallbacks = {
    en: [
      "That's interesting! Tell me more about it.",
      "I understand. What else would you like to discuss?",
      "Great point! How does that make you feel?",
      "Can you elaborate on that?",
      "That's a good question. Let me think about it."
    ],
    es: [
      "¡Eso es interesante! Cuéntame más.",
      "Entiendo. ¿Qué más te gustaría discutir?",
      "¡Buen punto! ¿Cómo te hace sentir eso?",
      "¿Puedes elaborar más sobre eso?",
      "Esa es una buena pregunta. Déjame pensar en eso."
    ]
  };

  const langFallbacks = fallbacks[language] || fallbacks.en;
  const randomIndex = Math.floor(Math.random() * langFallbacks.length);
  
  return {
    text: langFallbacks[randomIndex],
    detectedErrors: [],
    tokensUsed: 0,
    model: 'fallback'
  };
}

function getDefaultSuggestions(language) {
  const suggestions = {
    en: [
      "Talk about your hobbies and interests",
      "Describe your daily routine",
      "Discuss your favorite movie or book"
    ],
    es: [
      "Habla sobre tus pasatiempos e intereses",
      "Describe tu rutina diaria",
      "Discute tu película o libro favorito"
    ]
  };

  return suggestions[language] || suggestions.en;
}

function getFallbackVocabularyExercises(language, count) {
  const exercises = {
    en: [
      {
        type: 'fill_blank',
        question: 'Complete the sentence:',
        sentence: 'I _______ English every day.',
        correctAnswers: ['practice', 'Practice', 'PRACTICE'],
        hint: 'Verb in simple present tense',
        explanation: 'We use "practice" in simple present for habitual actions.'
      },
      {
        type: 'multiple_choice',
        question: 'What does "improve" mean?',
        options: ['To get worse', 'To get better', 'To stay the same', 'To stop'],
        correctIndex: 1,
        hint: 'Think about making progress',
        explanation: '"Improve" means to make something better or to get better at something.'
      },
      {
        type: 'word_order',
        question: 'Put the words in the correct order:',
        words: ['have', 'I', 'studying', 'been', 'for'],
        correctOrder: ['I', 'have', 'been', 'studying', 'for'],
        hint: 'Start with the subject (who is doing the action)',
        explanation: 'The correct sentence is "I have been studying for..." - Present Perfect Continuous.'
      }
    ],
    es: [
      {
        type: 'fill_blank',
        question: 'Completa la oración:',
        sentence: 'Yo _______ español todos los días.',
        correctAnswers: ['practico', 'Practico', 'PRACTICO'],
        hint: 'Verbo en presente simple',
        explanation: 'Usamos "practico" en presente simple para acciones habituales.'
      },
      {
        type: 'multiple_choice',
        question: '¿Qué significa "mejorar"?',
        options: ['Empeorar', 'Mejorar', 'Quedar igual', 'Parar'],
        correctIndex: 1,
        hint: 'Piensa en hacer progresos',
        explanation: '"Mejorar" significa hacer algo mejor o mejorar en algo.'
      },
      {
        type: 'word_order',
        question: 'Ordena las palabras correctamente:',
        words: ['he', 'estudiando', 'estado', 'por'],
        correctOrder: ['he', 'estado', 'estudiando', 'por'],
        hint: 'Empieza con el verbo auxiliar',
        explanation: 'La oración correcta es "he estado estudiando por..." - Pretérito Perfecto Compuesto.'
      }
    ]
  };

  return (exercises[language] || exercises.en).slice(0, count);
}

function getFallbackComprehensionExercises(language, count) {
  const exercises = {
    en: [
      {
        type: 'multiple_choice',
        question: 'Based on the material, what is the main purpose of language learning?',
        options: ['To communicate', 'To pass exams', 'To get a job', 'To travel'],
        correctIndex: 0,
        hint: 'Think about the most fundamental reason',
        explanation: 'The main purpose of learning a language is to communicate with others.'
      },
      {
        type: 'true_false',
        question: 'Evaluate this statement:',
        statement: 'Regular practice is important for language improvement.',
        correctAnswer: true,
        hint: 'Think about how skills develop',
        explanation: 'Regular practice is essential for building and maintaining language skills.'
      }
    ],
    es: [
      {
        type: 'multiple_choice',
        question: '¿Cuál es el propósito principal de aprender un idioma?',
        options: ['Comunicarse', 'Aprobar exámenes', 'Conseguir trabajo', 'Viajar'],
        correctIndex: 0,
        hint: 'Piensa en la razón más fundamental',
        explanation: 'El propósito principal de aprender un idioma es comunicarse con otros.'
      },
      {
        type: 'true_false',
        question: 'Evalúa esta afirmación:',
        statement: 'La práctica regular es importante para mejorar el idioma.',
        correctAnswer: true,
        hint: 'Piensa en cómo se desarrollan las habilidades',
        explanation: 'La práctica regular es esencial para construir y mantener habilidades lingüísticas.'
      }
    ]
  };

  return (exercises[language] || exercises.en).slice(0, count);
}

function getFallbackFeedback(language) {
  return {
    strengths: [
      'Bom vocabulário básico',
      'Estrutura de frases clara',
      'Participação ativa na conversa'
    ],
    improvements: [
      'Praticar mais tempo verbal',
      'Expansão do vocabulário',
      'Fluência nas respostas'
    ],
    tip: 'Continue praticando diariamente para melhorar sua fluência!'
  };
}

function parseFeedback(feedbackText) {
  // Parser simples para feedback gerado pela IA
  const lines = feedbackText.split('\n').filter(l => l.trim());
  
  return {
    strengths: lines.slice(0, 3).filter(l => l.includes('forte') || l.includes('bom')),
    improvements: lines.slice(3, 6).filter(l => l.includes('melhorar') || l.includes('área')),
    tip: lines[6] || 'Continue praticando!'
  };
}

// ============================================
// SERVICE: Geração de Materiais por IA
// ============================================
export const materialService = {
  /**
   * Gera material de estudo automaticamente
   */
  generateMaterial: async (language, difficulty, topic, type = 'article') => {
    if (!openai) {
      return getFallbackMaterial(language, topic);
    }

    try {
      const typePrompts = {
        article: `Crie um artigo educativo em ${language} de nível ${difficulty} sobre "${topic}". 
O artigo deve ter 300-500 palavras.
Use vocabulário apropriado para o nível ${difficulty}.
Inclua expressões idiomáticas relevantes.
Responda em formato JSON: { "title": "Título do artigo", "content": "Conteúdo completo do artigo"}`,
        story: `Crie uma história curta em ${language} de nível ${difficulty} sobre "${topic}".
A história deve ter 250-400 palavras.
Use vocabulário apropriado para o nível ${difficulty}.
Inclua diálogos naturais.
Responda em formato JSON: { "title": "Título da história", "content": "Conteúdo completo da história"}`,
        conversation: `Crie um roteiro de conversação em ${language} de nível ${difficulty} sobre "${topic}".
O roteiro deve ter 8-12 trocas de diálogo.
Use vocabulário apropriado para o nível ${difficulty}.
Inclua expressões naturais e coloquiais.
Responda em formato JSON: { "title": "Título da conversação", "content": "Roteiro completo de diálogo com Personas A e B"}`,
        vocabulary: `Crie uma lista de vocabulário em ${language} de nível ${difficulty} sobre o tema "${topic}".
A lista deve ter 20-30 palavras.
Inclua: palavra em ${language}, tradução em português, exemplo de uso.
Responda em formato JSON: { "title": "Vocabulário: ${topic}", "content": "Lista formatada com cada entrada no formato: Palavra - Tradução - Exemplo" }`
      };

      const prompt = typePrompts[type] || typePrompts.article;

      const response = await openai.chat.completions.create({
        model: config.models.exercises,
        messages: [
          { role: 'system', content: 'Você é um professor experiente de idiomas. Crie materiais educativos bem estruturados. Sempre responda em JSON válido.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 800,
        temperature: 0.8
      });

      const content = response.choices[0].message.content;
      const material = JSON.parse(content);

      return {
        type: 'ai_generated',
        ...material,
        generatedAt: Date.now(),
        topic: topic,
        difficulty: difficulty,
        materialType: type
      };
    } catch (error) {
      console.error('Erro ao gerar material:', error);
      return getFallbackMaterial(language, topic);
    }
  }
};

function getFallbackMaterial(language, topic) {
  const languageNames = {
    en: 'inglês',
    es: 'espanhol'
  };

  return {
    type: 'ai_generated',
    title: `${topic} - Material de ${languageNames[language] || language}`,
    content: `Este é um material de estudo gerado automaticamente sobre "${topic}" em ${languageNames[language] || language}.\n\nComo estamos em modo de desenvolvimento, este é um material de exemplo. Na implementação completa com a OpenAI, a IA gerará um conteúdo personalizado e detalhado especificamente para o seu nível de conhecimento e tema escolhido.\n\nVocabulário chave:\n- Palavra 1: Tradução e contexto\n- Palavra 2: Tradução e contexto\n- Palavra 3: Tradução e contexto\n\n\nExpressões importantes:\n- Expressão 1: Explicação\n- Expressão 2: Explicação\n\n\nPratique este conteúdo através dos exercícios disponíveis no app!`,
    generatedAt: Date.now(),
    topic: topic,
    difficulty: 'intermediate',
    materialType: 'article'
  };
}

// ============================================
// EXPORTS
// ============================================
export default {
  chat: chatService,
  exercises: exerciseService,
  feedback: feedbackService,
  material: materialService
};
