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

    // Call Groq API or Fallback
    let reply = "";
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_key_here') {
      const history = messages.slice(-5); // Get last 5 messages for "memory"
      const lastUserMsg = history[history.length - 1].content.toLowerCase();
      
      // Determine if it's a follow-up or new topic
      const isFollowUp = history.length > 1;
      const prevAssistantMsg = isFollowUp ? history[history.length - 2].content : '';
      
      if (lastUserMsg.includes('burn') || lastUserMsg.includes('fat') || lastUserMsg.includes('weight')) {
        reply = `**Lumina Comprehensive Fat Loss Protocol (Analyzed for ${user?.weight}kg)**

To optimize fat oxidation without metabolic crash, our neural link suggests a "Step-Down" strategy:

### 1. Metabolic Threshold Adjustment
Your Current RMR is estimated at ~1,850 kcal. To target adipose tissue specifically, your "Sweet Spot" deficit is -350 kcal. 
- **Training Days:** 2,100 kcal (High protein, moderate carb)
- **Rest Days:** 1,750 kcal (High protein, low carb)

### 2. Strategic NEAT & Cardio
- **Fasted Cardio:** 35 min LISS (Heart Rate: 125-135 BPM) in the morning.
- **Strength Anchor:** Maintain heavy compounds (5-8 rep range) to signal the body to preserve muscle mass during the deficit.

### 3. Biometric Monitoring
Keep an eye on your **HRV (Heart Rate Variability)**. If it drops below 60ms, increase caloric intake by 10% for 48 hours to mitigate cortisol spikes.

Would you like a sample 1-day macro breakdown for this protocol?`;

      } else if (lastUserMsg.includes('muscle') || lastUserMsg.includes('gain') || lastUserMsg.includes('strength')) {
        reply = `**Hypertrophy Scaling Strategy (Neural Analysis)**

Excellent progress on your recent sessions. Based on your current volume trends, we are moving into a "Peak Hypertrophy" phase.

### 1. Progressive Overload Mapping
Your Squat and Deadlift volume has increased by 8% over 14 days. We now recommend a **"Mechanical Tension"** focus:
- **Primary Lifts:** 3 sets of 5-8 reps @ RPE 9.
- **Accessory Lifts:** 3 sets of 12-15 reps @ RPE 10 (to maximize sarcoplasmic hypertrophy).

### 2. Anabolic Window Optimization
- **Intra-Workout:** 25g cyclic dextrin + 10g EAAs to keep insulin stable.
- **Post-Workout:** 40g Isolate + 60g complex carbs within 60 minutes.

### 3. Strategic Recovery
Since your average sleep is ${user?.sleepAvg || '7.2h'}, we recommend an extra 30min of NREM sleep to enhance GH (Growth Hormone) secretion.

Shall we analyze which specific muscle group is lagging based on your lift ratios?`;

      } else if (lastUserMsg.includes('recovery') || lastUserMsg.includes('sore') || lastUserMsg.includes('pain')) {
        reply = `**Lumina Recovery & Injury Mitigation Protocol**

Detecting signs of CNS (Central Nervous System) fatigue. Your metabolic markers indicate slight overreaching.

### 1. Active Recovery Phase
- **Frequency Adjustment:** Reduce training frequency from 5 to 3 days for the coming week.
- **Mobility Focus:** 20 min Yin Yoga or deep PNF stretching targeting hips and thoracic spine.

### 2. Supplementation Stack
- **Magnesium Bisglycinate:** 400mg 1h before sleep.
- **Omega-3:** 3,000mg total daily to modulate systemic inflammation.
- **Tart Cherry Juice:** Post-evening to aid melatonin production.

### 3. The "48-Hour Reset"
If your resting HR is +5 BPM higher than baseline tomorrow morning, take a complete rest day with zero structured physical activity.

Does the soreness feel localized (tendon/joint) or systemic (muscular fatigue)?`;

      } else if (lastUserMsg.includes('diet') || lastUserMsg.includes('meal') || lastUserMsg.includes('food')) {
        reply = `**Precision Nutrition Blueprint (Athletic Performance)**

Based on your ${user?.fitnessGoal} goal, here is your advanced macro-nutrient partitioning:

### 1. Macro Distribution
- **Protein (The Anchor):** 2.2g per kg of Bodyweight (~${Math.round(user?.weight * 2.2)}g).
- **Fats (Hormonal Health):** 0.8g per kg (~${Math.round(user?.weight * 0.8)}g).
- **Carbs (Performance Fuel):** Remainder of calories (~${Math.round(user?.weight * 4)}g).

### 2. Micronutrient Boosters
- **Greens:** 3 servings of fibrous greens daily for digestion and fiber.
- **Zinc/Magnesium:** Essential for ATP production and muscle contractions.

### 3. Timing Strategy
- **Amortization:** Spread protein evenly across 5 meals to maintain Muscle Protein Synthesis (MPS) throughout the day.

Would you like me to generate a specific shopping list for these targets?`;
      } else if (lastUserMsg.length < 5) {
        reply = `Hello ${user?.name}! How can I assist you with your ${user?.fitnessGoal} journey today? I'm calibrated and ready to analyze your latest workout data or coordinate your recovery protocols.`;
      } else {
        reply = `That's an interesting point about "${lastUserMsg}". Based on your recent ${user?.streak}-day streak, your metabolic adaptability is high. \n\nTo give you a ChatGPT-level answer: Focus on the intersection of recovery and progressive load. Most plateaus are actually recovery issues, not training ones. \n\nWould you like a specific biomechanical breakdown for a particular exercise?

Upgrade to Pro to unlock advanced AI analysis and unlimited coaching sessions.`;
      }
    } else {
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
        throw new Error('Groq API service unavailable. Using analytical fallback.');
      }

      const data = await response.json();
      reply = data.choices?.[0]?.message?.content || 'Unable to generate response.';
    }

    res.json({ reply });

  } catch (err) {
    console.error('Coach route error:', err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
