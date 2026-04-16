import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../utils/db.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const defaultWorkouts = [
  {
    id: 'w1', name: 'Lower Body Hypertrophy', category: 'LEGS', duration: 75, calories: 450, level: 'Advanced',
    exercises: [
      { name: 'Barbell Back Squat', sets: 5, reps: '4-6', muscles: ['Quadriceps', 'Glutes', 'Core'] },
      { name: 'Romanian Deadlift', sets: 4, reps: '8-10', muscles: ['Hamstrings', 'Erector Spinae'] },
      { name: 'Leg Extension', sets: 3, reps: '12-15', muscles: ['Quadriceps'] },
      { name: 'Lying Leg Curls', sets: 3, reps: '12-15', muscles: ['Hamstrings'] },
      { name: 'Calf Raises', sets: 4, reps: '15-20', muscles: ['Calves'] }
    ], isFeatured: true, imageUrl: null
  },
  {
    id: 'w2', name: 'Heavy Push Session', category: 'BACK', duration: 75, calories: 420, level: 'Advanced',
    exercises: [
      { name: 'Barbell Bench Press', sets: 5, reps: '3-5', muscles: ['Chest', 'Triceps', 'Shoulders'] },
      { name: 'Incline Dumbbell Press', sets: 4, reps: '8-10', muscles: ['Upper Chest'] },
      { name: 'Cable Flyes', sets: 3, reps: '12-15', muscles: ['Chest'] },
      { name: 'Tricep Dips', sets: 3, reps: '10-12', muscles: ['Triceps'] },
      { name: 'Overhead Press', sets: 4, reps: '6-8', muscles: ['Shoulders'] }
    ], isFeatured: false, imageUrl: null
  },
  {
    id: 'w3', name: 'Pull Day Elite', category: 'BACK', duration: 60, calories: 380, level: 'Intermediate',
    exercises: [
      { name: 'Conventional Deadlift', sets: 5, reps: '3-5', muscles: ['Hamstrings', 'Erector Spinae'] },
      { name: 'Barbell Row', sets: 4, reps: '6-8', muscles: ['Lats', 'Rhomboids'] },
      { name: 'Pull-ups', sets: 4, reps: '8-10', muscles: ['Lats', 'Biceps'] },
      { name: 'Face Pulls', sets: 3, reps: '15-20', muscles: ['Rear Deltoids'] }
    ], isFeatured: false, imageUrl: null
  }
];

// Get all workouts
router.get('/', authenticate, (req, res) => {
  const userWorkouts = db.find('workouts', { userId: req.user.id });
  res.json([...defaultWorkouts, ...userWorkouts]);
});

// Get workout by id
router.get('/:id', authenticate, (req, res) => {
  const def = defaultWorkouts.find(w => w.id === req.params.id);
  if (def) return res.json(def);
  const workout = db.findOne('workouts', { id: req.params.id, userId: req.user.id });
  if (!workout) return res.status(404).json({ message: 'Workout not found' });
  res.json(workout);
});

// Create workout session log
router.post('/session', authenticate, (req, res) => {
  try {
    const { workoutId, workoutName, exercises, duration, caloriesBurned, volume, intensity } = req.body;
    const session = db.insert('sessions', {
      id: uuidv4(),
      userId: req.user.id,
      workoutId,
      workoutName,
      exercises,
      duration,
      caloriesBurned,
      volume,
      intensity,
      date: new Date().toISOString()
    });

    // Update user XP
    const user = db.findOne('users', { id: req.user.id });
    const xpGain = Math.floor(caloriesBurned / 10) + duration;
    const newXp = (user.xp || 0) + xpGain;
    const newLevel = Math.floor(newXp / 500) + 1;
    db.update('users', { id: req.user.id }, { xp: newXp, level: newLevel, streak: (user.streak || 0) + 1 });

    res.status(201).json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get session history
router.get('/sessions/history', authenticate, (req, res) => {
  const sessions = db.find('sessions', { userId: req.user.id });
  res.json(sessions.reverse());
});

export default router;
