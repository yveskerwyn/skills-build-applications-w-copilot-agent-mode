import { Router } from 'express';

const router = Router();

const fallbackWorkouts = [
  { _id: 'workout-1', title: 'Tempo run', difficulty: 'moderate', duration: 35 },
  { _id: 'workout-2', title: 'Upper body strength', difficulty: 'challenging', duration: 40 },
];

router.get('/', (_req, res) => {
  res.json(fallbackWorkouts);
});

router.post('/', (req, res) => {
  const workout = {
    ...req.body,
    _id: `workout-${Date.now()}`,
  };
  res.status(201).json(workout);
});

export default router;
