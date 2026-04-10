const express = require('express');
const cors = require('cors');

const routes = require('./app/routes');
const connection = require('./database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(routes);

async function start() {
  try {
    await connection.authenticate();
    console.log('Database connected!');

    app.listen(3001, '0.0.0.0', () => {
  console.log('Servidor rodando na porta 3001');
});

  } catch (error) {
    console.error('Erro ao conectar ao banco:', error);
    setTimeout(start, 3000); // 🔥 tenta de novo
  }
}

start();