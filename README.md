# BEWEAR Bootcamp

Este é um projeto [Next.js](https://nextjs.org/) para uma loja de roupas esportivas, desenvolvido com as melhores práticas modernas.

## 🚀 Configuração Rápida

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar banco de dados (AUTOMÁTICO)

```bash
npm run db:setup
```

Este comando irá:

- Guiar você através da configuração do banco de dados
- Criar o arquivo `.env` automaticamente
- Executar as migrações e popular o banco com dados de exemplo

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) para ver o resultado.

## 🗄️ Banco de Dados

O projeto usa **PostgreSQL** com **Drizzle ORM**. Opções de banco:

- **Neon** (Recomendado - Gratuito)
- **Supabase** (Gratuito)
- **PostgreSQL Local**

### Scripts disponíveis

- `npm run db:setup` - Configuração automática do banco
- `npm run db:push` - Cria/atualiza tabelas
- `npm run db:generate` - Gera arquivos de migração
- `npm run db:studio` - Interface web para visualizar dados
- `npm run db:seed` - Popula o banco com dados de exemplo

## 📁 Estrutura do Projeto

```
src/
├── app/                 # App Router do Next.js
├── components/          # Componentes React
├── db/                  # Configuração do banco de dados
│   ├── schema.ts       # Schema das tabelas
│   ├── seed.ts         # Dados de exemplo
│   └── index.ts        # Conexão com o banco
└── lib/                # Utilitários
```

## 🛍️ Funcionalidades

- **Catálogo de Produtos**: Categorias, produtos e variantes
- **Interface Moderna**: Design responsivo com Tailwind CSS
- **Banco de Dados**: PostgreSQL com Drizzle ORM
- **Dados de Exemplo**: 6 categorias, 24 produtos, 60+ variantes

## 🛠️ Tecnologias

- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Drizzle ORM** - ORM para PostgreSQL
- **Neon/Supabase** - Banco de dados na nuvem

## 📚 Aprendizado

Para aprender mais sobre as tecnologias usadas:

- [Next.js Documentation](https://nextjs.org/docs)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Neon Database](https://neon.tech/)

## 🚀 Deploy

O projeto pode ser facilmente deployado na [Vercel](https://vercel.com) ou qualquer plataforma que suporte Next.js.
