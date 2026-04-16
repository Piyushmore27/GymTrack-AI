import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { db } from '../utils/db.js';

const router = express.Router();

router.post('/chat', authenticate, async (req, res) => {
  try {
    const { messages, userContext } = req.body;

    // Get user profile for context
    const user = db.findOne('users', { id: req.user.id });
    const sessions = db.find('sessions', { userId: req.user.id });
    const recentSession = sessions[sessions.length - 1];

    const systemPrompt = `You are an elite AI fitness coach called "The Kinetic Analyst" for the GymTrack AI platform (Lumina Analytics). You are highly knowledgeable in exercise science, biomechanics, nutrition, and recovery protocols.

Athlete Profile:
- Name: ${user?.name || 'Athlete'}
- Primary Goal: ${user?.primaryObjective || 'Build Muscle'}
- Height: ${user?.height || 175}cm | Weight: ${user?.weight || 75}kg
- Body Fat: ${user?.bodyFat || 15}% | Muscle Mass: ${user?.muscleMass || 35}kg
- Level: ${user?.level || 1} | Streak: ${user?.streak || 0} days
- Personal Bests: Squat ${user?.personalBests?.backSquat || 0}kg, Bench ${user?.personalBests?.benchPress || 0}kg, Deadlift ${user?.personalBests?.deadlift || 0}kg
${recentSession ? `- Last Session: ${recentSession.workoutName} (${recentSession.duration} min, ${recentSession.caloriesBurned} kcal)` : ''}

Your coaching style:
- Be precise, data-driven, and results-focused
- Give actionable advice with specific sets/reps/weights when relevant
- Reference the athlete's actual biometric data and history
- Be motivating but realistic
- Keep responses concise (2-4 paragraphs max)
- Use fitness terminology naturally
- If asked about injury or pain, always recommend consulting a medical professional`;

    const apiMessages = messages.map(m => ({
      role: m.role,
      content: m.content
    }));

    // Call Groq API
const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
  },
  body: JSON.stringify({
    model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
    max_tokens: 1024,
    messages: [
      { role: 'system', content: systemPrompt },
      ...apiMessages
    ]
  })
});

if (!response.ok) {
  const err = await response.json();
  console.error('Groq API error:', err);
  return res.status(500).json({ message: 'AI service error', detail: err.error?.message });
}

const data = await response.json();
const reply = data.choices?.[0]?.message?.content || 'Unable to generate response.';

    res.json({ reply });

  } catch (err) {
    console.error('Coach route error:', err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
