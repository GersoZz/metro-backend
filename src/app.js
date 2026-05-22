require('dotenv').config();
const express = require('express');
const cors = require('cors');
const DatabaseConnection = require('./config/database');
const vehiclesRouter = require('./routes/vehicles');
const routesRouter = require('./routes/routes');
const alertsRouter = require('./routes/alerts');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/vehicles', vehiclesRouter);
app.use('/api/routes',   routesRouter);
app.use('/api/alerts',   alertsRouter);

app.get('/api/health', (_req, res) => {
  const db = DatabaseConnection.getInstance();
  res.json({
    status: 'ok',
    database: {
      ...db.getStatus(),
      singleton_instance_id: db.id,
    },
    timestamp: new Date(),
  });
});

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

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

start();
