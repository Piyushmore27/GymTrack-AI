# GymTrack AI V2: The Neural Core Strategy
**Focus**: Transitioning from Static Demo Data to Real-Time Biometric Analysis.

## 1. Vision: "The Pulse"
GymTrack AI will no longer show disconnected numbers. Every chart, insight, and coaching tip will be a direct result of user interaction. If there is no activity, the app guides the user to create it.

## 2. Module A: Zero-State Onboarding (New Enrollments)
When a user joins, the dashboard enters "Calibration Mode".
- **Biometric Setup**: Mandatory entry of Weight, Height, Age, and Body Fat % (optional).
- **Goal Mapping**: User selects a specialized path (e.g., "Strength Foundation", "Metabolic Burn", "Hybrid Athlete").
- **Discovery Cards**: Instead of empty graphs, show:
    - *"Calibrating Neural Link... (0/3 Workouts Logged)"*
    - *"Analyzing Metabolic Baseline... (Awaiting Diet Data)"*

## 3. Module B: The Daily Bio-Pulse (Recurrent Engagement)
A non-intrusive 30-second form that appears on the first app open of the day.
- **Inputs**:
    - **Rest**: Hours of sleep + Quality (1-5).
    - **Vibe**: Subjective energy level (1-10).
    - **Strain**: Localized muscle soreness map (Visual Selector).
- **Outcome**: 
    - Dashboard "Unlocks" after submission.
    - **Readiness Score**: A dynamic gauge showing if the user should push hard or take a rest day.
    - **AI Adjustment**: AI Coach edits today's workout sets/reps based on the strain report.

## 4. Technical Blueprint
### Backend
- Update `/analytics/dashboard` to return `null` datasets if no records exist.
- New Endpoint: `POST /user/daily-pulse` to save morning check-in data.
- New Endpoint: `GET /user/readiness` to calculate the daily score.

### Frontend
- **Readiness Gauge**: A premium, animated circular meter on the Dashboard.
- **Pulse Transition**: A smooth glassmorphism overlay that asks "How's your biology today?" before showing analytics.

## 5. Phased Implementation
1. **Phase 1**: Clean-up (Remove demo data from DB/Endpoints).
2. **Phase 2**: The Induction (Build the 3-step biometric onboarding).
3. **Phase 3**: The Daily Pulse (Implement the morning check-in UI and logic).
4. **Phase 4**: Neural Link (Connect check-in data to AI Coach responses).

## 6. Visual Integrity Commitment
Maintaining the **Premium Design Language** is a priority.
- The transition from demo data to real data will NOT degrade the quality of the UI.
- All high-fidelity charts, gradients, and glassmorphism elements will remain intact.
- The UI will evolve based on the density of the user's original data, ensuring a state-of-the-art visual experience even with a single data point.
