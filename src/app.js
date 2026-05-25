require('dotenv').config();
const express = require('express');
const cors = require('cors');
const DatabaseConnection = require('./config/database');
const vehiclesRouter = require('./routes/vehicles');
const routesRouter = require('./routes/routes');
const alertsRouter = require('./routes/alerts');

function buildApp() {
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

  return app;
}

module.exports = buildApp;
