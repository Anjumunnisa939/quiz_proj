# 🎯 QUIZ MASTER - QUICK REFERENCE CARD

**Print this page for quick reference!**

---

## ⚡ 30-SECOND SETUP

```bash
# Terminal 1
cd backend && npm install && npm run dev

# Terminal 2 (new terminal)
cd frontend && npm install && npm start
```

Visit: **http://localhost:3000** ✅

---

## 📁 KEY FILES

### Backend (Run First!)
```
backend/server.js          ← Start here
backend/data/quizzes.json  ← Edit to add quizzes
backend/.env              ← Configuration
```

### Frontend (Run Second!)
```
frontend/src/App.js       ← Main app
frontend/src/components/  ← 7 components
frontend/src/styles/      ← 9 CSS files
```

---

## 🚀 COMMON COMMANDS

```bash
# Backend
npm install              # Install dependencies
npm run dev             # Start with auto-reload
npm start               # Start production

# Frontend
npm install             # Install dependencies
npm start               # Start dev server
npm run build           # Build for production

# Utilities
npm cache clean --force # Clear npm cache
npm outdated           # Check for updates
```

---

## 🔌 API ENDPOINTS

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Health check |
| GET | `/api/quiz/quizzes` | Get all quizzes |
| GET | `/api/quiz/:id` | Get quiz questions |
| POST | `/api/quiz/submit` | Submit answers |
| POST | `/api/quiz/validate-answer` | Validate single answer |

---

## 🎨 CUSTOMIZATION

### Change Colors
```css
/* frontend/src/styles/index.css */
:root {
  --primary-color: #6366f1;        /* Change this */
  --secondary-color: #ec4899;      /* Change this */
  --success-color: #10b981;        /* Change this */
}
```

### Add Quiz
```json
{
  "id": "quiz_3",
  "title": "Your Title",
  "description": "Your Description",
  "questions": [
    {
      "id": 1,
      "question": "Question?",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": 0,
      "category": "Category",
      "difficulty": "easy"
    }
  ],
  "timePerQuestion": 30,
  "totalQuestions": 1
}
```

### Change Timer Duration
```json
"timePerQuestion": 45  /* Change from 30 to 45 seconds */
```

---

## 🎯 FOLDER STRUCTURE AT A GLANCE

```
quiz_proj/
├── README.md           ← Read first
├── SETUP.md           ← Installation guide
├── BUILD_SUMMARY.md   ← What was built
├── ARCHITECTURE.md    ← System design
├── INDEX.md          ← Navigation guide
│
├── backend/
│   ├── server.js
│   ├── routes/quizRoutes.js
│   ├── models/Quiz.js
│   ├── data/quizzes.json
│   └── package.json
│
└── frontend/
    ├── src/App.js
    ├── src/components/  (7 files)
    ├── src/styles/      (9 files)
    ├── src/hooks/       (2 files)
    ├── src/utils/api.js
    └── package.json
```

---

## ✅ VERIFICATION CHECKLIST

After setup:
- [ ] `http://localhost:5000/api/health` → responds
- [ ] `http://localhost:3000` → loads
- [ ] Quiz selection screen visible
- [ ] Can click "Start Quiz"
- [ ] Timer appears
- [ ] Can select answers
- [ ] Can complete and see results
- [ ] Dark mode toggle works

---

## 🐛 QUICK FIXES

| Problem | Solution |
|---------|----------|
| Port 5000 in use | Change PORT in `.env` |
| Can't connect | Verify both servers running |
| Quizzes not showing | Check `quizzes.json` syntax |
| Dark mode not working | Clear localStorage |
| Timer not working | Restart frontend |

---

## 📚 DOCUMENTATION QUICK LINKS

| Need | File | Time |
|------|------|------|
| Overview | README.md | 10 min |
| Setup Instructions | SETUP.md | 15 min |
| API Details | BACKEND.md | 10 min |
| Components | FRONTEND.md | 10 min |
| Architecture | ARCHITECTURE.md | 15 min |
| Navigation | INDEX.md | 5 min |

---

## 🌐 API EXAMPLES

### Get All Quizzes
```bash
curl http://localhost:5000/api/quiz/quizzes
```

### Get Specific Quiz
```bash
curl http://localhost:5000/api/quiz/quiz_1
```

### Submit Answers
```bash
curl -X POST http://localhost:5000/api/quiz/submit \
  -H "Content-Type: application/json" \
  -d '{
    "quizId": "quiz_1",
    "answers": [
      {"questionId": 1, "selectedOption": 2},
      {"questionId": 2, "selectedOption": 1}
    ]
  }'
```

---

## 🎨 THEME COLORS

**Light Mode:**
- Background: White (#ffffff)
- Text: Dark (#1e293b)
- Primary: Indigo (#6366f1)

**Dark Mode:**
- Background: Dark slate (#0f172a)
- Text: Light (#f8fafc)
- Primary: Indigo (#6366f1)

---

## 📱 RESPONSIVE BREAKPOINTS

```css
Mobile:          < 480px
Tablet:          480px - 768px
Desktop:         > 768px
Large Desktop:   > 1200px
```

---

## 🏆 GRADING SYSTEM

| Grade | Range | Status |
|-------|-------|--------|
| A | 90-100% | Outstanding |
| B | 80-89% | Very Good |
| C | 70-79% | Good |
| D | 60-69% | Fair |
| F | 0-59% | Needs Work |

---

## 🔑 COMPONENT NAMES

**7 React Components:**
1. StartScreen.js
2. QuizScreen.js
3. Question.js
4. Timer.js
5. ProgressBar.js
6. ResultScreen.js
7. ThemeToggle.js

**2 Custom Hooks:**
1. useTheme() - Dark mode
2. useQuiz() - Quiz state

---

## 🚀 DEPLOYMENT COMMANDS

### Heroku (Backend)
```bash
heroku create app-name
heroku config:set CLIENT_URL=https://frontend.com
git push heroku main
```

### Vercel (Frontend)
```bash
npm run build
vercel deploy --prod
# Set REACT_APP_API_URL in environment
```

---

## 📞 ENVIRONMENT VARIABLES

**Backend (.env):**
```
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
```

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## ⚙️ TECHNOLOGY VERSIONS

```
Node.js:      14.0+
npm:          6.0+
React:        18.2.0
Express.js:   4.18.2
```

---

## 🎯 PROJECT STATS

- **Components:** 7
- **Hooks:** 2
- **API Endpoints:** 5
- **CSS Files:** 9
- **Sample Quizzes:** 2
- **Sample Questions:** 15
- **Documentation Files:** 7
- **Total Code:** 2000+ lines

---

## ✨ KEY FEATURES

✅ Responsive Design
✅ Dark/Light Mode
✅ Real-time Timer
✅ Progress Tracking
✅ Score Calculation
✅ Answer Review
✅ Smooth Animations
✅ Accessibility Support
✅ Error Handling
✅ Modern UI

---

## 📖 READ FIRST

**New User?** Read in order:
1. BUILD_SUMMARY.md (5 min)
2. SETUP.md (15 min)
3. README.md (10 min)

**Just want to run it?** 
→ SETUP.md (Steps 1-11)

---

## 🎉 YOU'RE ALL SET!

Everything is ready. Just:
1. Run setup commands (3-5 min)
2. Visit http://localhost:3000
3. Start quizzing!

**Happy Coding!** 🚀

---

**Print This Card** 📋
**Keep for Reference** ✅
**Share with Team** 👥

---

**Quiz Master v1.0**
*Production-Ready Full-Stack Application*
