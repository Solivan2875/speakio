import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Youtube,
  FileText,
  Type,
  Upload,
  Loader2,
  AlertCircle,
  File,
  Trash2,
  Play,
  CheckCircle,
  Lock,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import AIInputTab from './AIInputTab';

// ============================================
// HEADER SIMPLES PARA TELAS INTERNAS
// ============================================
const SimpleHeader = ({ title, onBack }) => (
  <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
      <button
        onClick={onBack}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <ArrowLeft className="w-5 h-5 text-gray-600" />
      </button>
      <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
    </div>
  </header>
);

// ============================================
// BOTÃO DE TAB
// ============================================
const TabButton = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${active
        ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-200'
        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
      }`}
  >
    <Icon className="w-5 h-5" />
    <span>{label}</span>
  </button>
);

// ============================================
// EXTRATOR DE ID DO YOUTUBE
// ============================================
const extractYouTubeId = (url) => {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
};

// ============================================
// INPUT DO YOUTUBE COM PREVIEW
// ============================================
const YouTubeInput = ({ value, onChange, preview, onPreviewLoad }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const url = e.target.value;
    onChange(url);
    setError(null);

    const videoId = extractYouTubeId(url);
    if (videoId) {
      setIsLoading(true);
      // Simular carregamento do preview
      setTimeout(() => {
        onPreviewLoad({
          id: videoId,
          title: 'How to Learn English Fast - 10 Tips',
          channel: 'English Learning Channel',
          duration: '12:45',
          thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
        });
        setIsLoading(false);
      }, 800);
    } else if (url && url.length > 10) {
      setError('URL inválida. Cole um link do YouTube válido.');
      onPreviewLoad(null);
    } else {
      onPreviewLoad(null);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Cole o link do vídeo do YouTube
      </label>
      <div className="relative">
        <input
          type="url"
          value={value}
          onChange={handleChange}
          placeholder="https://www.youtube.com/watch?v=..."
          className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${error ? 'border-red-300 bg-red-50' : 'border-gray-200'
            }`}
        />
        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <Loader2 className="w-5 h-5 text-indigo-500 animate-spin" />
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
          <AlertCircle className="w-4 h-4" />
          {error}
        </p>
      )}

      {/* Preview do Vídeo */}
      {preview && !isLoading && (
        <div className="mt-4 bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
          <div className="relative">
            <img
              src={preview.thumbnail}
              alt={preview.title}
              className="w-full aspect-video object-cover"
              onError={(e) => {
                e.target.src = `https://img.youtube.com/vi/${preview.id}/hqdefault.jpg`;
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
              {preview.duration}
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 line-clamp-2">{preview.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{preview.channel}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// DROPZONE PARA PDF
// ============================================
const PDFDropzone = ({ file, onFileSelect, onRemove }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragIn = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOut = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'application/pdf') {
        handleFile(file);
      }
    }
  };

  const handleFile = (file) => {
    if (file.size > 10 * 1024 * 1024) {
      alert('Arquivo muito grande. Máximo 10MB.');
      return;
    }
    onFileSelect({
      name: file.name,
      size: file.size,
      type: file.type,
      file: file
    });
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  if (file) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">{file.name}</h3>
            <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
          </div>
          <button
            onClick={onRemove}
            className="p-2 hover:bg-green-100 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${isDragging
          ? 'border-indigo-500 bg-indigo-50'
          : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
        }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleInputChange}
        className="hidden"
      />

      <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${isDragging ? 'bg-indigo-100' : 'bg-gray-100'
        }`}>
        <Upload className={`w-8 h-8 ${isDragging ? 'text-indigo-500' : 'text-gray-400'}`} />
      </div>

      <p className={`font-medium ${isDragging ? 'text-indigo-600' : 'text-gray-700'}`}>
        {isDragging ? 'Solte o arquivo aqui' : 'Arraste um PDF aqui'}
      </p>
      <p className="text-sm text-gray-500 mt-1">
        ou clique para selecionar
      </p>
      <p className="text-xs text-gray-400 mt-3">
        Máximo 10MB
      </p>
    </div>
  );
};

// ============================================
// INPUT DE TEXTO
// ============================================
const TextInput = ({ value, onChange }) => {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const minWords = 100;
  const isEnough = wordCount >= minWords;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Cole o texto que deseja estudar
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cole aqui um artigo, notícia, ou qualquer texto em inglês/espanhol que você queira usar como base para praticar..."
        rows={10}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
      />

      <div className={`mt-2 flex items-center gap-2 text-sm ${isEnough ? 'text-green-600' : 'text-gray-500'
        }`}>
        {isEnough ? (
          <CheckCircle className="w-4 h-4" />
        ) : (
          <AlertCircle className="w-4 h-4" />
        )}
        <span>
          {wordCount} palavras • {isEnough ? 'Ótimo!' : `Mínimo recomendado: ${minWords} palavras`}
        </span>
      </div>
    </div>
  );
};

// ============================================
// TELA DE PROCESSAMENTO
// ============================================
const ProcessingScreen = ({ progress, onCancel }) => (
  <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6">
    <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
      <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
    </div>

    <h2 className="text-xl font-semibold text-gray-900 mb-2">
      Processando material...
    </h2>
    <p className="text-gray-500 mb-6">
      Analisando conteúdo e gerando exercícios
    </p>

    <div className="w-full max-w-xs mb-4">
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-gray-500 text-center mt-2">{progress}%</p>
    </div>

    <button
      onClick={onCancel}
      className="text-gray-500 hover:text-gray-700 text-sm"
    >
      Cancelar
    </button>
  </div>
);

// ============================================
// AVISO DE LIMITE (FREE)
// ============================================
const LimitWarning = ({ used, total, type }) => {
  const remaining = total - used;

  if (remaining > 0) {
    return (
      <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 px-4 py-3 rounded-xl">
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <span>
          Você pode enviar mais {remaining} {type === 'material' ? 'material' : ''} hoje (plano Free)
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-3 rounded-xl">
      <Lock className="w-4 h-4 flex-shrink-0" />
      <span>
        Limite diário atingido. Faça upgrade para continuar!
      </span>
    </div>
  );
};

// ============================================
// TELA PRINCIPAL DE UPLOAD
// ============================================
const UploadScreen = ({ user, onBack, onMaterialReady, onUpgrade, language, userLevel }) => {
  const [activeTab, setActiveTab] = useState('youtube');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [youtubePreview, setYoutubePreview] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [textContent, setTextContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [aiGeneratedContent, setAiGeneratedContent] = useState(null);

  const isFree = user.plan === 'free';
  const canUpload = !isFree || user.dailyMaterialUsed < 1;

  const tabs = [
    { id: 'youtube', label: 'YouTube', icon: Youtube },
    { id: 'pdf', label: 'PDF', icon: FileText },
    { id: 'text', label: 'Texto', icon: Type },
    { id: 'ai', label: 'IA Generativa', icon: Sparkles }
  ];

  const canProcess = () => {
    if (!canUpload) return false;

    switch (activeTab) {
      case 'youtube':
        return youtubePreview !== null;
      case 'pdf':
        return pdfFile !== null;
      case 'text':
        return textContent.trim().split(/\s+/).length >= 50;
      default:
        return false;
    }
  };

  const handleProcess = () => {
    if (!canProcess()) return;

    setIsProcessing(true);
    setProcessingProgress(0);

    // Simular processamento
    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);

          // Preparar dados do material
          let materialData = {
            type: activeTab,
            processedAt: Date.now()
          };

          switch (activeTab) {
            case 'youtube':
              materialData = {
                ...materialData,
                title: youtubePreview.title,
                source: youtubeUrl,
                thumbnail: youtubePreview.thumbnail,
                duration: youtubePreview.duration,
                // Conteúdo para exercícios - usando título e canal como base
                // Em produção, extrairíamos as legendas do vídeo
                content: `YouTube video: ${youtubePreview.title}. This is a video about language learning from the channel ${youtubePreview.channel}. The video discusses various topics related to improving language skills through practical exercises and conversation practice.`
              };
              break;
            case 'pdf':
              // TODO: Em produção, usar uma biblioteca como pdf.js para extrair texto
              materialData = {
                ...materialData,
                title: pdfFile.name,
                source: 'PDF Upload',
                fileSize: pdfFile.size,
                // Conteúdo placeholder - em produção extrairíamos o texto do PDF
                content: `PDF Document: ${pdfFile.name}. This document contains educational content for language learning. It covers vocabulary, grammar, and practical usage of the target language with examples and exercises.`
              };
              break;
            case 'text':
              materialData = {
                ...materialData,
                title: textContent.substring(0, 50) + '...',
                source: 'Texto colado',
                wordCount: textContent.trim().split(/\s+/).length,
                // O conteúdo real do texto colado - usado para gerar exercícios
                content: textContent
              };
              break;
          }

          setTimeout(() => {
            setIsProcessing(false);
            console.log('📦 [UploadScreen] Material pronto:', {
              type: materialData.type,
              title: materialData.title,
              hasContent: !!materialData.content,
              contentPreview: materialData.content?.substring(0, 100)
            });
            onMaterialReady(materialData);
          }, 500);

          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  const handleCancel = () => {
    setIsProcessing(false);
    setProcessingProgress(0);
  };

  if (isProcessing) {
    return <ProcessingScreen progress={Math.round(processingProgress)} onCancel={handleCancel} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleHeader title="Enviar Material" onBack={onBack} />

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Aviso de limite para usuários Free */}
        {isFree && (
          <div className="mb-6">
            <LimitWarning used={user.dailyMaterialUsed} total={1} type="material" />
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-3 mb-6">
          {tabs.map(tab => (
            <TabButton
              key={tab.id}
              icon={tab.icon}
              label={tab.label}
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            />
          ))}
        </div>

        {/* Conteúdo da Tab */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
          {activeTab === 'youtube' && (
            <YouTubeInput
              value={youtubeUrl}
              onChange={setYoutubeUrl}
              preview={youtubePreview}
              onPreviewLoad={setYoutubePreview}
            />
          )}

          {activeTab === 'pdf' && (
            <PDFDropzone
              file={pdfFile}
              onFileSelect={setPdfFile}
              onRemove={() => setPdfFile(null)}
            />
          )}

          {activeTab === 'text' && (
            <TextInput
              value={textContent}
              onChange={setTextContent}
            />
          )}

          {activeTab === 'ai' && (
            <AIInputTab
              language={language}
              userLevel={userLevel}
              onMaterialGenerated={(material) => {
                setAiGeneratedContent(material);
                setIsProcessing(true);
                setProcessingProgress(0);

                // Simular progresso
                const interval = setInterval(() => {
                  setProcessingProgress(prev => {
                    if (prev >= 100) {
                      clearInterval(interval);
                      setIsProcessing(false);
                      setTimeout(() => {
                        onMaterialReady({
                          ...material,
                          source: 'IA Generativa',
                          type: 'ai_generated'
                        });
                        setAiGeneratedContent(null);
                      }, 500);
                      return 100;
                    }
                    return prev + Math.random() * 20;
                  });
                }, 300);
              }}
            />
          )}
        </div>

        {/* Botão de Processar */}
        <button
          onClick={handleProcess}
          disabled={!canProcess()}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${canProcess()
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
        >
          {canUpload ? (
            <>
              Processar Material
              <ArrowRight className="w-5 h-5" />
            </>
          ) : (
            <>
              <Lock className="w-5 h-5" />
              Limite atingido
            </>
          )}
        </button>

        {/* Link para upgrade se limite atingido */}
        {!canUpload && (
          <button
            onClick={onUpgrade}
            className="w-full mt-4 text-indigo-600 font-medium hover:text-indigo-700"
          >
            Fazer upgrade para enviar mais →
          </button>
        )}

        {/* Dicas */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Dicas para melhores resultados
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            {activeTab === 'youtube' && (
              <>
                <li>• Escolha vídeos com legenda disponível</li>
                <li>• Vídeos de 5-15 minutos funcionam melhor</li>
                <li>• Prefira conteúdo educativo ou entrevistas</li>
              </>
            )}
            {activeTab === 'pdf' && (
              <>
                <li>• PDFs com texto selecionável funcionam melhor</li>
                <li>• Artigos e capítulos de livros são ideais</li>
                <li>• Evite PDFs escaneados como imagem</li>
              </>
            )}
            {activeTab === 'text' && (
              <>
                <li>• Cole artigos, notícias ou posts de blog</li>
                <li>• Textos de 200-500 palavras são ideais</li>
                <li>• Escolha temas que você tem interesse</li>
              </>
            )}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default UploadScreen;
