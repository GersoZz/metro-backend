require('dotenv').config();
const buildApp = require('./app');
const DatabaseConnection = require('./config/database');

const PORT = process.env.PORT || 3001;

async function start() {
  const db1 = DatabaseConnection.getInstance();
  const db2 = DatabaseConnection.getInstance();
  console.log('¿Misma instancia?', db1 === db2);

  try {
    await DatabaseConnection.getInstance().connect();
  } catch (err) {
    console.error('Error al conectar a la base de datos:', err.message);
  }

  buildApp().listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

start();
