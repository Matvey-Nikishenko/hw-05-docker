import { Router } from 'express';

const users = [
  { id: '1', name: 'Ada Lovelace' },
  { id: '2', name: 'Grace Hopper' },
  { id: '42', name: 'Alan Turing' },
];

export const usersRouter = Router();

usersRouter.use((req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'no token' });
  }
  next();
});

usersRouter.get('/', (req, res) => {
  res.json({ items: users, total: users.length });
});

usersRouter.get('/:id', (req, res) => {
  const user = users.find((candidate) => candidate.id === req.params.id);

  if (!user) {
    return res.status(404).json({ error: 'user not found' });
  }

  res.json({
    ...user,
    url: req.url,
    originalUrl: req.originalUrl,
  });
});
