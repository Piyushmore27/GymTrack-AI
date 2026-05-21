import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import workoutRoutes from './routes/workouts.js';
import dietRoutes from './routes/diet.js';
import analyticsRoutes from './routes/analytics.js';
import coachRoutes from './routes/coach.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:6001', credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/diet', dietRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/coach', coachRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'GymTrack AI Online', timestamp: new Date() }));

app.listen(PORT, () => console.log(`🚀 Lumina Backend running on http://localhost:${PORT}`));
