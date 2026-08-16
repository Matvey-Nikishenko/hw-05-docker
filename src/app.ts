import express, { type ErrorRequestHandler } from 'express';

import { usersRouter } from './routes/users.js';

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'internal server error' });
};

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  app.use('/api/users', usersRouter);

  app.use((req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  app.use(errorHandler);

  return app;
}
