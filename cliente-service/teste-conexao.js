import sequelize from './config/database.js';
import Cliente from './models/Cliente.js';

async function testar() {
  try {
    // Tenta autenticar com o banco
    await sequelize.authenticate();
    console.log('✅ Conexão estabelecida com sucesso!');

    // Sincroniza o modelo (isso cria a tabela no MySQL)
    await sequelize.sync({ alter: true });
    console.log('✅ Tabela de Clientes sincronizada com sucesso!');

  } catch (error) {
    console.error('❌ Erro ao conectar ou sincronizar:', error);
  } finally {
    process.exit();
  }
}

testar();
