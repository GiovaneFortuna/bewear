# Configuração do Banco de Dados

## 1. Criar arquivo .env

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
# Database URL for PostgreSQL connection
# Replace with your actual database URL from Neon, Supabase, or other PostgreSQL provider
DATABASE_URL="postgresql://username:password@hostname:port/database_name"

# Example for Neon:
# DATABASE_URL="postgresql://username:password@ep-xxx-xxx-xxx.region.aws.neon.tech/database_name?sslmode=require"

# Example for Supabase:
# DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"

# Example for local PostgreSQL:
# DATABASE_URL="postgresql://username:password@localhost:5432/bewear_db"
```

## 2. Configurar um banco de dados PostgreSQL

### Opção A: Neon (Recomendado - Gratuito)

1. Acesse [neon.tech](https://neon.tech)
2. Crie uma conta gratuita
3. Crie um novo projeto
4. Vá em "Connection Details" e copie a connection string
5. Substitua na variável `DATABASE_URL`

### Opção B: Supabase (Gratuito)

1. Acesse [supabase.com](https://supabase.com)
2. Crie uma conta gratuita
3. Crie um novo projeto
4. Vá em "Settings" > "Database"
5. Copie a connection string e substitua na variável `DATABASE_URL`

### Opção C: PostgreSQL Local

1. Instale PostgreSQL localmente
2. Crie um banco de dados chamado `bewear_db`
3. Use a URL: `postgresql://username:password@localhost:5432/bewear_db`

## 3. Executar os comandos

Depois de configurar o `.env`, execute os seguintes comandos:

```bash
# Criar as tabelas no banco de dados
npm run db:push

# Popular o banco com dados de exemplo
npm run db:seed

# (Opcional) Abrir o Drizzle Studio para visualizar os dados
npm run db:studio
```

## 4. Verificar se funcionou

Se tudo estiver configurado corretamente, você verá mensagens de sucesso como:

- "✅ Dados limpos com sucesso!"
- "📂 Criando categorias..."
- "📦 Criando produto: [nome do produto]"
- "✅ Seeding concluído com sucesso!"

## Scripts disponíveis

- `npm run db:push` - Cria/atualiza as tabelas no banco
- `npm run db:generate` - Gera arquivos de migração
- `npm run db:studio` - Abre o Drizzle Studio (interface web)
- `npm run db:seed` - Popula o banco com dados de exemplo
