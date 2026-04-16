# GymTrack AI — Lumina Analytics

A full-stack fitness tracking application built with the MERN stack (MongoDB replaced with JSON file-based database).

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Express.js (Node.js)
- **Database**: JSON file-based storage (in `/database` folder)

## Project Structure
```
lumina/
├── frontend/          # React + Vite app
├── backend/           # Express API server
└── database/          # JSON data files (auto-created on first run)
```

## Getting Started

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Run Backend (Terminal 1)
```bash
cd backend
npm run dev
# Server starts on http://localhost:5000
```

### 4. Run Frontend (Terminal 2)
```bash
cd frontend
npm run dev
# App starts on http://localhost:5173
```

## Features
- 🔐 Auth (Register / Login / JWT)
- 🏋️ Workout Library with Active Session Timer
- 📊 Performance Analytics with Charts
- 🥗 Diet Planner with Macro Tracking
- 🤖 AI Coach Chat Interface
- 👤 User Profile with Achievements
- ⚙️ Settings with Biometric Config

## Database
All data is stored as JSON files in the `/database` folder:
- `users.json` — User accounts
- `workouts.json` — Custom workouts
- `sessions.json` — Workout session logs
- `diet_plans.json` — Daily meal plans
- `analytics.json` — Analytics cache
