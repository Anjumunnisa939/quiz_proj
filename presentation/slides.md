Title: Quiz Project — Overview
Subtitle: React frontend + Node/Express backend

---
Title: Project Summary
- Modern quiz application supporting timers, progress, randomized questions
- Accessibility-friendly and responsive UI
- Backend API for quizzes, scoring, and validation

---
Title: Key Features
- Multiple quiz sets and question types
- Timer per quiz with auto-submit
- Randomized question order and answer shuffling
- Dark / Light theme toggle with persistence
- Progress bar and result breakdown

---
Title: Architecture
- Frontend: React (components, hooks, CSS)
- Backend: Node.js + Express (routes, models, middleware)
- Data: in-repo JSON (for demo) — easily replaceable with DB
- Communication: REST API between frontend and backend

---
Title: Backend — Important Files
- `server.js` — Express app entry
- `routes/quizRoutes.js` — API endpoints
- `models/Quiz.js` — quiz loading, shuffle, scoring
- `data/quizzes.json` — sample quiz data
- `.env` — environment variables

---
Title: Frontend — Important Files
- `src/App.js` — main React app shell
- `src/components/` — StartScreen, QuizScreen, Question, Timer, ResultScreen
- `src/hooks/` — `useQuiz`, `useTheme`
- `src/utils/api.js` — API fetch helpers
- `src/styles/` — CSS variables and component styles

---
Title: How to Run Locally
1. Install Node.js (LTS) and npm
2. Backend
   - `cd quiz_proj\backend`
   - `npm install`
   - `npm run dev` (or `node server.js`)
3. Frontend
   - open new terminal
   - `cd quiz_proj\frontend`
   - `npm install`
   - `npm start`
4. Open `http://localhost:3000` in browser

---
Title: Deployment Notes
- Use environment variables for production DB and client URL
- Build frontend with `npm run build` and serve statically (Nginx / static hosting)
- Use process managers (PM2) or containerization (Docker) for backend

---
Title: Testing & Validation
- Manual testing: verify API endpoints with `curl` / `Invoke-RestMethod`
- Unit tests: add Jest for frontend and backend as next step

---
Title: Screenshots & Notes
- Add screenshots to `presentation/assets/` and update slides if desired

---
Title: Contact / Next Steps
- Extend with persistent DB (MongoDB / Postgres)
- Add user accounts, leaderboards, analytics
- CI/CD pipeline for automated deploys

---
Title: End
- Thank you — Quiz Project demo and documentation included in repo
