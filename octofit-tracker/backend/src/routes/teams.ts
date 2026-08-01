import { Router } from 'express';

const router = Router();

const fallbackTeams = [
  { _id: 'team-1', name: 'Velocity', members: 6, goal: 'Weekly mileage challenge' },
  { _id: 'team-2', name: 'Summit', members: 5, goal: 'Strength consistency' },
];

router.get('/', (_req, res) => {
  res.json(fallbackTeams);
});

router.post('/', (req, res) => {
  const team = {
    ...req.body,
    _id: `team-${Date.now()}`,
  };
  res.status(201).json(team);
});

export default router;
