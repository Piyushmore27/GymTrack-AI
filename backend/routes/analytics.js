import express from 'express';
import { db } from '../utils/db.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/performance', authenticate, (req, res) => {
  const sessions = db.find('sessions', { userId: req.user.id });
  const user = db.findOne('users', { id: req.user.id });

  // Generate 6-month trend data
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  const strengthTrend = [20, 40, 55, 45, 70, 85];
  const cardioTrend = [30, 25, 40, 65, 55, 72];

  const totalVolume = sessions.reduce((sum, s) => sum + (s.volume || 0), 0);
  const avgCalories = sessions.length
    ? Math.round(sessions.reduce((sum, s) => sum + (s.caloriesBurned || 0), 0) / sessions.length)
    : 642;

  res.json({
    efficiency: avgCalories,
    powerOutput: 285,
    metabolicAge: user?.metabolicAge || 24,
    strengthTrend: months.map((m, i) => ({ month: m, value: strengthTrend[i] })),
    cardioTrend: months.map((m, i) => ({ month: m, value: cardioTrend[i] })),
    fitnessBalance: {
      strength: 85, endurance: 78, agility: 65, flexibility: 50, power: 90
    },
    predictedPRs: {
      squat: { current: user?.personalBests?.backSquat || 185, trend: '+4.2%' },
      bench: { current: user?.personalBests?.benchPress || 120, trend: '+1.8%' },
      deadlift: { current: user?.personalBests?.deadlift || 210, trend: '+2.5%' }
    },
    plateauDetection: {
      exercise: 'Bench Press',
      message: 'No progress detected in 21 days.',
      strategy: 'Shift to eccentric-focused loading (80% 1RM) for 2 weeks to reset CNS response.'
    },
    recoveryWindows: {
      peakReadiness: 'Tomorrow, 08:30 AM',
      hardTraining: 'Thurs, 04:00 PM – 07:00 PM'
    },
    totalSessions: sessions.length
  });
});

router.get('/dashboard', authenticate, (req, res) => {
  const sessions = db.find('sessions', { userId: req.user.id });
  const user = db.findOne('users', { id: req.user.id });
  const today = new Date().toISOString().split('T')[0];
  const todaySession = sessions.find(s => s.date?.startsWith(today));

  // Weekly caloric data
  const weekData = [1800, 2100, 2450, 3120, 2800, 2600, 2450];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  res.json({
    caloriesBurned: todaySession?.caloriesBurned || 1240,
    duration: todaySession?.duration || 45,
    heartRate: 132,
    performance: 88,
    recovery: 72,
    workoutIntensity: 72,
    fitnessBreakdown: { strength: 45.2, cardio: 32.8, endurance: 22.0 },
    streak: user?.streak || 22,
    weeklyCalories: days.map((d, i) => ({ day: d, value: weekData[i] })),
    insights: [
      { type: 'goal', title: 'Weight goal reached in 14 days at current intensity.', detail: 'Based on your last 7 active sessions and current caloric deficit.' },
      { type: 'recovery', title: 'Early sleep recommended tonight. HRV is slightly low.', detail: 'A 20-minute stretching session will improve muscle elasticity.' }
    ]
  });
});

export default router;
