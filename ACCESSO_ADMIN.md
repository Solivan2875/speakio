# 🔐 Credenciais de Acesso Administrativo - Speakio

## Informações de Login

### Usuário
```
admin
```

### Senha
```
Speakio2026!
```

## 📋 Informações Importantes

- **Propósito**: Acesso restrito para desenvolvimento e testes
- **Validade**: Até o lançamento oficial do app
- **Localização**: `src/contexts/AuthContext.jsx` (linhas 10-14)
- **Storage**: LocalStorage do navegador (`speakio_auth`)

## 🔧 Como Remover a Proteção

Para remover a proteção de login após o lançamento:

1. Abra o arquivo `src/App.jsx`
2. Comente a verificação de autenticação:
   ```javascript
   // if (!isAuthenticated) {
   //   return null;
   // }
   ```
3. Remova o `LoginModal` do render

## 🔐 Como Alterar Senha

Edite o arquivo `src/contexts/AuthContext.jsx`:

```javascript
const ADMIN_CREDENTIALS = {
  username: 'novo_usuario',
  password: 'nova_senha_segura!'
};
```

## 🚀 Como Acessar

1. Abra o app no navegador
2. O modal de login aparecerá automaticamente
3. Insira as credenciais acima
4. Clique em "Entrar"
5. O app liberará automaticamente

## 💡 Dicas de Segurança

- **NUNCA** compartilhe estas credenciais em público
- Mude a senha antes de compartilhar o código
- Em produção, use autenticação real com backend
- Limpe o localStorage se esquecer a senha (F12 > Application > Local Storage > speakio_auth)

## 📝 Notas de Desenvolvimento

- A sessão é mantida no localStorage
- Ao fechar e abrir o navegador, a sessão continua
- Para fazer logout manual, adicione um botão no dashboard
- Para testar login novamente, limpe o localStorage

---

**⚠️ ATENÇÃO**: Este sistema é temporário para desenvolvimento. Não use em produção!
