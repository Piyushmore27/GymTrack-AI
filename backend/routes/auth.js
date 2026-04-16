import express from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../utils/db.js';
import { generateToken, authenticate } from '../middleware/auth.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, primaryObjective } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });

    const existing = db.findOne('users', { email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = db.insert('users', {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      primaryObjective: primaryObjective || 'Build Muscle',
      level: 1,
      xp: 0,
      streak: 0,
      height: 175,
      weight: 75,
      bodyFat: 15,
      muscleMass: 35,
      metabolicAge: 25,
      tier: 'Standard',
      achievements: [],
      personalBests: {
        backSquat: 0,
        benchPress: 0,
        deadlift: 0
      }
    });

    const { password: _, ...safeUser } = user;
    const token = generateToken({ id: user.id, email: user.email });
    res.status(201).json({ user: safeUser, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = db.findOne('users', { email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const { password: _, ...safeUser } = user;
    const token = generateToken({ id: user.id, email: user.email });
    res.json({ user: safeUser, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get current user
router.get('/me', authenticate, (req, res) => {
  const user = db.findOne('users', { id: req.user.id });
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

// Update profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const { name, email, password, height, weight, bodyFat, muscleMass, primaryObjective } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email;
    if (password) updates.password = await bcrypt.hash(password, 10);
    if (height) updates.height = height;
    if (weight) updates.weight = weight;
    if (bodyFat) updates.bodyFat = bodyFat;
    if (muscleMass) updates.muscleMass = muscleMass;
    if (primaryObjective) updates.primaryObjective = primaryObjective;

    const updated = db.update('users', { id: req.user.id }, updates);
    const { password: _, ...safeUser } = updated;
    res.json(safeUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
