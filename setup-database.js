#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🚀 Configuração do Banco de Dados BEWEAR");
console.log("=====================================\n");

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  try {
    // Verificar se o arquivo .env já existe
    const envPath = path.join(process.cwd(), ".env");
    if (fs.existsSync(envPath)) {
      console.log("⚠️  Arquivo .env já existe!");
      const overwrite = await question("Deseja sobrescrever? (y/N): ");
      if (overwrite.toLowerCase() !== "y") {
        console.log("❌ Configuração cancelada.");
        rl.close();
        return;
      }
    }

    console.log("📋 Escolha uma opção para configurar o banco de dados:\n");
    console.log("1. Neon (Recomendado - Gratuito)");
    console.log("2. Supabase (Gratuito)");
    console.log("3. PostgreSQL Local");
    console.log("4. Inserir URL manualmente\n");

    const choice = await question("Digite sua escolha (1-4): ");

    let databaseUrl = "";

    switch (choice) {
      case "1":
        console.log("\n🌐 Configurando Neon...");
        console.log("1. Acesse https://neon.tech");
        console.log("2. Crie uma conta gratuita");
        console.log("3. Crie um novo projeto");
        console.log('4. Vá em "Connection Details"');
        console.log("5. Copie a connection string\n");
        databaseUrl = await question("Cole a URL do Neon aqui: ");
        break;

      case "2":
        console.log("\n🔥 Configurando Supabase...");
        console.log("1. Acesse https://supabase.com");
        console.log("2. Crie uma conta gratuita");
        console.log("3. Crie um novo projeto");
        console.log('4. Vá em "Settings" > "Database"');
        console.log("5. Copie a connection string\n");
        databaseUrl = await question("Cole a URL do Supabase aqui: ");
        break;

      case "3":
        console.log("\n💻 Configurando PostgreSQL Local...");
        const host =
          (await question("Host (padrão: localhost): ")) || "localhost";
        const port = (await question("Porta (padrão: 5432): ")) || "5432";
        const database =
          (await question("Nome do banco (padrão: bewear_db): ")) ||
          "bewear_db";
        const username = await question("Usuário: ");
        const password = await question("Senha: ");

        databaseUrl = `postgresql://${username}:${password}@${host}:${port}/${database}`;
        break;

      case "4":
        console.log("\n✏️  Inserção manual...");
        databaseUrl = await question("Cole a URL completa do banco de dados: ");
        break;

      default:
        console.log("❌ Opção inválida!");
        rl.close();
        return;
    }

    // Criar o arquivo .env
    const envContent = `# Database URL for PostgreSQL connection
DATABASE_URL="${databaseUrl}"

# Configurado automaticamente pelo setup-database.js
`;

    fs.writeFileSync(envPath, envContent);
    console.log("\n✅ Arquivo .env criado com sucesso!");

    // Perguntar se quer executar os comandos
    console.log("\n🔧 Deseja executar os comandos do banco de dados agora?");
    const runCommands = await question("(y/N): ");

    if (runCommands.toLowerCase() === "y") {
      console.log("\n🚀 Executando comandos...\n");

      const { execSync } = require("child_process");

      try {
        console.log("📊 Criando tabelas...");
        execSync("npm run db:push", { stdio: "inherit" });

        console.log("\n🌱 Populando banco com dados...");
        execSync("npm run db:seed", { stdio: "inherit" });

        console.log("\n🎉 Configuração concluída com sucesso!");
        console.log("💡 Para visualizar os dados, execute: npm run db:studio");
      } catch (error) {
        console.error("\n❌ Erro ao executar os comandos:", error.message);
        console.log(
          "💡 Execute manualmente: npm run db:push && npm run db:seed",
        );
      }
    } else {
      console.log("\n📝 Para executar manualmente, use:");
      console.log("   npm run db:push");
      console.log("   npm run db:seed");
    }
  } catch (error) {
    console.error("❌ Erro durante a configuração:", error.message);
  } finally {
    rl.close();
  }
}

main();
