import { Router } from 'express';

const router = Router();

const fallbackLeaderboard = [
  { _id: 'rank-1', name: 'Maya Chen', points: 980 },
  { _id: 'rank-2', name: 'Jordan Lee', points: 875 },
  { _id: 'rank-3', name: 'Alex Rivera', points: 842 },
];

router.get('/', (_req, res) => {
  res.json(fallbackLeaderboard);
});

export default router;
