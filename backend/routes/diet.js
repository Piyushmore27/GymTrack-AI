import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../utils/db.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const defaultMeals = {
  breakfast: [
    { name: 'Protein Oats with Berries', calories: 420, protein: 35, carbs: 55, fats: 8, time: '08:00 AM' },
    { name: 'Egg White Omelette', calories: 280, protein: 42, carbs: 10, fats: 7, time: '08:00 AM' },
    { name: 'Greek Yogurt Bowl', calories: 320, protein: 28, carbs: 38, fats: 6, time: '08:00 AM' }
  ],
  lunch: [
    { name: 'Grilled Chicken Quinoa Salad', calories: 520, protein: 48, carbs: 42, fats: 12, time: '01:30 PM' },
    { name: 'Turkey & Avocado Wrap', calories: 480, protein: 38, carbs: 45, fats: 14, time: '01:30 PM' },
    { name: 'Tuna Pasta Salad', calories: 440, protein: 40, carbs: 48, fats: 9, time: '01:30 PM' }
  ],
  dinner: [
    { name: 'Salmon with Roasted Asparagus', calories: 580, protein: 52, carbs: 22, fats: 28, time: '07:00 PM' },
    { name: 'Lean Beef Stir Fry', calories: 520, protein: 46, carbs: 38, fats: 18, time: '07:00 PM' },
    { name: 'Chicken & Sweet Potato', calories: 560, protein: 50, carbs: 48, fats: 14, time: '07:00 PM' }
  ]
};

// Get today's diet plan
router.get('/today', authenticate, (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  let plan = db.findOne('diet_plans', { userId: req.user.id, date: today });

  if (!plan) {
    const daySeed = new Date().getDate();
    plan = {
      id: uuidv4(),
      userId: req.user.id,
      date: today,
      meals: {
        breakfast: defaultMeals.breakfast[daySeed % defaultMeals.breakfast.length],
        lunch: defaultMeals.lunch[(daySeed + 1) % defaultMeals.lunch.length],
        dinner: defaultMeals.dinner[(daySeed + 2) % defaultMeals.dinner.length]
      },
      hydration: { current: 2.4, goal: 3.5 },
      calorieGoal: 2800,
      logged: { breakfast: true, lunch: true, dinner: false }
    };
    db.insert('diet_plans', plan);
  }

  // Calculate macros
  const meals = Object.values(plan.meals);
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = meals.reduce((sum, m) => sum + m.fats, 0);
  const totalMacros = totalProtein + totalCarbs + totalFats;

  res.json({
    ...plan,
    macros: {
      protein: Math.round((totalProtein / totalMacros) * 100),
      carbs: Math.round((totalCarbs / totalMacros) * 100),
      fats: Math.round((totalFats / totalMacros) * 100)
    },
    totalCalories,
    caloriesConsumed: 840,
    caloriesBurned: 2260
  });
});

// Log a meal
router.post('/log', authenticate, (req, res) => {
  try {
    const { mealType } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const plan = db.findOne('diet_plans', { userId: req.user.id, date: today });
    if (!plan) return res.status(404).json({ message: 'No plan for today' });

    const updated = db.update('diet_plans', { id: plan.id }, {
      logged: { ...plan.logged, [mealType]: true }
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update hydration
router.put('/hydration', authenticate, (req, res) => {
  try {
    const { amount } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const plan = db.findOne('diet_plans', { userId: req.user.id, date: today });
    if (!plan) return res.status(404).json({ message: 'No plan for today' });

    const newAmount = Math.min((plan.hydration?.current || 0) + amount, plan.hydration?.goal || 3.5);
    const updated = db.update('diet_plans', { id: plan.id }, {
      hydration: { ...plan.hydration, current: parseFloat(newAmount.toFixed(1)) }
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get meal options
router.get('/options', authenticate, (req, res) => {
  res.json(defaultMeals);
});

export default router;
