import { Router } from 'express';
import Activity from '../models/Activity';

const router = Router();

const fallbackActivities = [
  {
    _id: 'activity-1',
    title: 'Morning run',
    type: 'cardio',
    duration: 30,
    completedAt: new Date().toISOString(),
  },
  {
    _id: 'activity-2',
    title: 'Strength circuit',
    type: 'strength',
    duration: 45,
    completedAt: new Date().toISOString(),
  },
];

router.get('/', async (_req, res) => {
  try {
    const activities = await Activity.find().sort({ completedAt: -1 }).limit(5).lean();
    res.json(activities);
  } catch (error) {
    res.json(fallbackActivities);
  }
});

router.post('/', async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (error) {
    const fallbackActivity = {
      ...req.body,
      _id: `activity-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    res.status(201).json(fallbackActivity);
  }
});

export default router;
