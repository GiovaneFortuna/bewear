# Configuração do Google OAuth

Este projeto usa o Better Auth para autenticação e suporta login com Google OAuth. Para habilitar o login com Google, você precisa configurar as credenciais do Google OAuth.

## 🔧 Configuração do Google OAuth

### 1. Criar um projeto no Google Cloud Console

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API do Google+ (se necessário)

### 2. Configurar credenciais OAuth 2.0

1. No Google Cloud Console, vá para **"APIs & Services"** > **"Credentials"**
2. Clique em **"Create Credentials"** > **"OAuth 2.0 Client IDs"**
3. Selecione **"Web application"** como tipo de aplicação
4. Configure as URLs de redirecionamento autorizadas:
   - Para desenvolvimento: `http://localhost:3000/api/auth/callback/google`
   - Para produção: `https://seu-dominio.com/api/auth/callback/google`

### 3. Obter as credenciais

Após criar o OAuth 2.0 Client ID, você receberá:

- **Client ID**: Uma string longa que começa com números
- **Client Secret**: Uma string secreta

### 4. Configurar as variáveis de ambiente

Adicione as seguintes variáveis ao seu arquivo `.env`:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=seu_google_client_id_aqui
GOOGLE_CLIENT_SECRET=seu_google_client_secret_aqui
```

### 5. Reiniciar o servidor

Após configurar as variáveis de ambiente, reinicie o servidor de desenvolvimento:

```bash
npm run dev
```

## 🚨 Nota Importante

- **Nunca commite** suas credenciais do Google no repositório
- O arquivo `.env` já está no `.gitignore` para proteger suas credenciais
- Para produção, configure as variáveis de ambiente no seu provedor de hospedagem

## 🔍 Verificação

Após a configuração, você deve ver:

- O botão "Continuar com Google" na página de login
- Login funcionando sem erros no console

## 🆘 Solução de Problemas

Se você ainda ver erros relacionados ao Google OAuth:

1. Verifique se as credenciais estão corretas no `.env`
2. Confirme se as URLs de redirecionamento estão configuradas corretamente
3. Certifique-se de que a API do Google+ está ativada
4. Verifique se o projeto está ativo no Google Cloud Console

## 🎯 Como Funciona Agora

- **Sem configuração do Google**: O sistema funciona normalmente com email/senha, e o botão do Google mostra uma mensagem de erro amigável
- **Com configuração do Google**: O login com Google funciona normalmente
