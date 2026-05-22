require('dotenv').config();
const express = require('express');
const cors = require('cors');

// TODO: implementar Singleton
const DatabaseConnection = require('./config/database');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

const PORT = process.env.PORT || 3001;

async function start() {
  try {
    await DatabaseConnection.getInstance().connect();
  } catch (err) {
    console.error('Error al conectar a la base de datos:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

start();
