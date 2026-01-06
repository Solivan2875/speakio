# 🎨 Guia Visual do Speakio

Este documento descreve como o app Speakio deve aparecer no navegador.

---

## 📱 TELA 1: Boas-vindas (WelcomeScreen)

### Layout
```
┌─────────────────────────────────────────┐
│                                     │
│           🗣️ (animado)              │
│                                     │
│             Speakio                   │
│     Aprenda Idiomas Conversando       │
│                                     │
│  Domine novos idiomas através de     │
│  conversas naturais com IA.          │
│  Pratique onde e quando quiser.     │
│                                     │
│  ┌───────┐ ┌───────┐            │
│  │  🤖  │ │  📚  │            │
│  │  IA   │ │Mat.   │            │
│  │Chat   │ │Diversos│            │
│  └───────┘ └───────┘            │
│                                     │
│  ┌───────┐ ┌───────┐            │
│  │  🎯  │ │  🏆  │            │
│  │Feedbk.│ │Gamif. │            │
│  │Detalh.│ │       │            │
│  └───────┘ └───────┘            │
│                                     │
│     [Começar Agora →]              │
│                                     │
│   Gratuito • Sem cartão de crédito   │
│                                     │
└─────────────────────────────────────────┘
```

### Características Visuais
- **Background**: Gradiente de roxo (indigo → purple → pink)
- **Logo**: Emoji 🗣️ grande animando (bounce)
- **Cards**: 4 cards com ícones grandes, fundo semitransparente branco
- **Botão**: Branco, texto roxo, grande e destacado
- **Animações**: Logo pulando, hover no botão

---

## 📱 TELA 2: Onboarding - Step 1 (Seleção de Idioma)

### Layout
```
┌─────────────────────────────────────────┐
│  ← Escolha seu idioma               │
├─────────────────────────────────────────┤
│  ████████████░░░░                   │
├─────────────────────────────────────────┤
│                                     │
│  Selecione o idioma que deseja       │
│  aprender. Você pode adicionar mais   │
│  depois.                            │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 🇺🇸 Inglês                    │   │
│  │    English                      │   │
│  │                        [✓]     │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 🇪🇸 Espanhol                  │   │
│  │    Español                     │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 🇫🇷 Francês                   │   │
│  │    Français                    │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 🇩🇪 Alemão                    │   │
│  │    Deutsch                     │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 🇮🇹 Italiano                  │   │
│  │    Italiano                   │   │
│  └─────────────────────────────────┘   │
│                                     │
├─────────────────────────────────────────┤
│    [Continuar →]                    │
└─────────────────────────────────────────┘
```

### Características Visuais
- **Background**: Cinza claro (#f9fafb)
- **Header**: Branco com borda, título grande
- **Progress bar**: 2 barras, primeira roxa
- **Cards de idioma**: Branco, borda 2px, destacado quando selecionado
- **Ícone de check**: Aparece no idioma selecionado

---

## 📱 TELA 3: Onboarding - Step 2 (Modo de Correção)

### Layout
```
┌─────────────────────────────────────────┐
│  ← Configure seu aprendizado         │
├─────────────────────────────────────────┤
│  ████████████████████               │
├─────────────────────────────────────────┤
│                                     │
│  Como você gostaria de receber       │
│  correções durante suas conversas?   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ ◉ Durante a conversa          │   │
│  │   Receba correções em tempo    │   │
│  │   real                         │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ ○ Após a conversa             │   │
│  │   Veja todas as correções     │   │
│  │   no final                     │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ ○ Sem correções               │   │
│  │   Pratique livremente          │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 💡 Dica: Você pode alterar    │   │
│  │ essa configuração a qualquer   │   │
│  │ momento nas preferências.       │   │
│  └─────────────────────────────────┘   │
│                                     │
├─────────────────────────────────────────┤
│    [Começar a Aprender →]          │
└─────────────────────────────────────────┘
```

### Características Visuais
- **Progress bar**: 2 barras, ambas roxas
- **Cards de modo**: Radio button estilizado, destaque quando selecionado
- **Card de dica**: Fundo azul claro, texto azul escuro

---

## 📱 TELA 4: Dashboard

### Layout
```
┌─────────────────────────────────────────┐
│  🗣️ Speakio               [👤]      │
├─────────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ Bem-vindo ao Speakio!          │   │
│  │                                 │   │
│  │ Você está no nível              │   │
│  │ 1 - Iniciante                  │   │
│  │                                 │   │
│  │ ┌───────────────────────────┐    │   │
│  │ │ 🔥 0 dias              │    │   │
│  │ │ Pratique todos os dias  │    │   │
│  │ │ para manter seu streak!  │    │   │
│  │ └───────────────────────────┘    │   │
│  │ (fundo gradiente roxo)          │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌──────────────┐ ┌──────────────┐   │
│  │ 📤 Enviar    │ │ 💬 Prática   │   │
│  │    Material   │ │    Rápida    │   │
│  │ YouTube, PDF, │ │ Sem material │   │
│  │ texto        │ │              │   │
│  └──────────────┘ └──────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 🎯 Desafio do Dia              │   │
│  │                                 │   │
│  │ Converse por pelo menos 5 minutos │   │
│  │                                 │   │
│  │ 0/5 min • +20 XP ao completar  │   │
│  └─────────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────────┐   │
│  │ 💡 Dica: Para usar a IA,       │   │
│  │ adicione sua chave da OpenAI    │   │
│  │ no arquivo .env                │   │
│  └─────────────────────────────────┘   │
│                                     │
└─────────────────────────────────────────┘
```

### Características Visuais
- **Header**: Sticky, logo à esquerda, perfil à direita
- **Card de boas-vindas**: Gradiente roxo, texto branco
- **Cards de ação**: Um roxo destacado, outro branco com borda
- **Card de desafio**: Branco, borda cinza
- **Card de dica**: Fundo azul claro, texto azul

---

## 🎨 Paleta de Cores

### Cores Primárias
- **Indigo**: `#6366f1` (bg-indigo-500)
- **Indigo Dark**: `#4f46e5` (bg-indigo-600)
- **Purple**: `#a855f7` (bg-purple-500)
- **Pink**: `#ec4899` (bg-pink-500)

### Cores Neutras
- **White**: `#ffffff`
- **Gray 50**: `#f9fafb` (bg-gray-50)
- **Gray 200**: `#e5e7eb` (border-gray-200)
- **Gray 600**: `#4b5563` (text-gray-600)
- **Gray 900**: `#111827` (text-gray-900)

### Cores de Feedback
- **Blue 50**: `#eff6ff` (bg-blue-50)
- **Blue 200**: `#bfdbfe` (border-blue-200)
- **Blue 900**: `#1e3a8a` (text-blue-900)

---

## 🔄 Fluxo de Navegação

```
1. WelcomeScreen
   └─> Clicar em "Começar Agora"
       └─> OnboardingScreen (Step 1)
           └─> Selecionar idioma
               └─> Clicar em "Continuar"
                   └─> OnboardingScreen (Step 2)
                       └─> Selecionar modo de correção
                           └─> Clicar em "Começar a Aprender"
                               └─> Dashboard
```

---

## 📐 Responsividade

### Desktop (> 768px)
- Container: `max-w-2xl` (672px) centralizado
- Cards: 2 colunas (grid-cols-2)
- Padding: 1rem (16px)

### Mobile (< 768px)
- Container: 100% de largura
- Cards: 1 coluna (stack vertical)
- Padding: 1rem (16px)

---

## 🎯 Animações

### Hover Effects
- Botões: Elevação (shadow-2xl) e cor mais escura
- Cards: Borda muda de cor
- Ícones: Slight scale transform

### Transitions
- Duração: 300ms
- Função: `transition-all duration-300`
- Suave: `ease-in-out`

### Special Animations
- Logo (Welcome): `animate-bounce` (vertical bounce)
- Progress bars: `transition-colors` (suave mudança de cor)

---

## 📱 Testando o App

### Como Acessar
```bash
# O servidor deve estar rodando em:
http://localhost:5173
```

### Fluxo de Teste
1. Você verá a tela de boas-vindas (gradiente roxo)
2. Clique em "Começar Agora"
3. Selecione um idioma (Inglês selecionado por padrão)
4. Clique em "Continuar"
5. Selecione modo de correção (Durante a conversa por padrão)
6. Clique em "Começar a Aprender"
7. Você verá o dashboard

### Dicas de Navegação
- Use os botões grandes para navegação principal
- Clique no ícone de perfil no header para acessar configurações
- A barra de progresso mostra onde você está no onboarding

---

## 🐛 Solução de Problemas

### Se a tela não carregar
```bash
# Pare o servidor (Ctrl+C)
# Reinicie:
cd speakio
npm run dev
```

### Se os estilos não aparecerem
```bash
# Verifique se Tailwind está configurado:
# O arquivo tailwind.config.js deve existir
# O arquivo index.css deve ter as diretivas @tailwind
```

### Se o localStorage não funcionar
```bash
# Limpe o cache do navegador:
# Pressione F12 > Application > Local Storage > Clear All
```

---

## 📝 Notas de Desenvolvimento

### Estado Atual
- ✅ WelcomeScreen implementado
- ✅ OnboardingScreen implementado
- ✅ Dashboard básico implementado
- ✅ Navegação funcional
- ✅ Persistência de dados (localStorage)
- ⏳ Dashboard completo (cards de stats, multi-idioma)
- ⏳ Upload de materiais
- ⏳ Chat com IA
- ⏳ Sistema de feedback

### Próximas Implementações
1. Dashboard completo (cards de stats)
2. Tela de perfis multi-idioma
3. Upload de materiais (YouTube, PDF, texto)
4. Interface de chat
5. Sistema de exercícios
6. Tela de feedback
7. Modais de gamificação

---

🎨 **Guia Visual criado para referência do app Speakio**
