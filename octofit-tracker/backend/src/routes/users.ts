import { Router } from 'express';

const router = Router();

const fallbackUsers = [
  { _id: 'user-1', name: 'Maya Chen', email: 'maya@example.com', role: 'captain' },
  { _id: 'user-2', name: 'Jordan Lee', email: 'jordan@example.com', role: 'member' },
];

router.get('/', (_req, res) => {
  res.json(fallbackUsers);
});

router.post('/', (req, res) => {
  const user = {
    ...req.body,
    _id: `user-${Date.now()}`,
  };
  res.status(201).json(user);
});

export default router;
