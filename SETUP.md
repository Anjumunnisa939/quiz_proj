# Step-by-Step Setup Instructions

## Complete Installation & Running Guide

### Step 1: Prerequisites Check

Ensure you have installed:

```bash
# Check Node.js version (should be 14 or higher)
node --version

# Check npm version (should be 6 or higher)
npm --version

# If not installed, download from https://nodejs.org
```

---

## BACKEND SETUP

### Step 2: Navigate to Backend Directory

```bash
cd quiz_proj/backend
```

### Step 3: Install Backend Dependencies

```bash
npm install
```

This will install:
- express (web framework)
- cors (cross-origin support)
- dotenv (environment variables)
- uuid (unique identifiers)
- nodemon (development auto-reload)

### Step 4: Verify .env File

The `.env` file should already exist with:

```properties
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
```

You can modify these values if needed.

### Step 5: Start Backend Server

**Option A: Development Mode (with auto-reload)**
```bash
npm run dev
```

**Option B: Production Mode**
```bash
npm start
```

**Expected Output:**
```
╔════════════════════════════════════════╗
║  Quiz Application Backend Server       ║
║  Running on port 5000                  ║
║  Environment: development               ║
║  Client URL: http://localhost:3000     ║
╚════════════════════════════════════════╝
```

### Step 6: Test Backend

**Option A: Using Browser**
```
Visit: http://localhost:5000/api/health
```

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-04T10:30:00Z"
}
```

**Option B: Using curl**
```bash
curl http://localhost:5000/api/health
```

**Option C: Get Quizzes**
```bash
curl http://localhost:5000/api/quiz/quizzes
```

✅ **Backend is ready when you see the health check response**

---

## FRONTEND SETUP

### Step 7: Open New Terminal

Keep the backend terminal running and open a new terminal window.

### Step 8: Navigate to Frontend Directory

```bash
cd quiz_proj/frontend
```

### Step 9: Install Frontend Dependencies

```bash
npm install
```

This will install:
- react (UI library)
- react-dom (React DOM)
- axios (HTTP client)
- react-scripts (build tools)

**Note:** This may take 2-5 minutes depending on internet speed.

### Step 10: Create .env File (Optional)

The frontend will automatically use `http://localhost:5000/api` by default.

To customize, create `.env`:
```properties
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 11: Start Frontend Development Server

```bash
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view quiz-app-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

The browser should automatically open to `http://localhost:3000`

✅ **Frontend is ready when you see the quiz selection screen**

---

## VERIFY EVERYTHING IS WORKING

### Checklist:

- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:3000`
- [ ] Quiz selection screen displays
- [ ] Quizzes are visible (General Knowledge, JavaScript Basics)
- [ ] Can click "Start Quiz" button
- [ ] Quiz interface loads with questions
- [ ] Timer countdown works
- [ ] Progress bar updates
- [ ] Can select answers
- [ ] Can navigate between questions
- [ ] Can complete quiz and see results
- [ ] Dark/light mode toggle works
- [ ] Dark mode persists on refresh

---

## FIRST TIME USE WALKTHROUGH

### 1. Select a Quiz
- Open `http://localhost:3000`
- You should see 2 quizzes available:
  - **General Knowledge** (10 questions, 5 minutes)
  - **JavaScript Basics** (5 questions, 2.5 minutes)
- Click "Start Quiz" on any quiz

### 2. Take the Quiz
- Read the question carefully
- Click one of the 4 options
- Click "Next" to move to next question
- You can navigate using dots or Previous/Next buttons
- Answer all questions before finishing

### 3. Time Management
- Each question has a timer
- When time expires, automatically moves to next
- Watch the timer color change:
  - Green: Time abundant (>50%)
  - Yellow: Time running low (>25%)
  - Red: Time almost up (<25%)

### 4. Review Results
- After completing all questions, click "Finish"
- See your score, grade, and detailed review
- Review correct/incorrect answers
- Click "Retake Quiz" to try again
- Click "Back to Home" to select different quiz

### 5. Dark Mode
- Click moon icon (🌙) in header for dark mode
- Click sun icon (☀️) to switch back to light mode
- Your choice is saved automatically

---

## WORKING WITH THE PROJECT

### Adding New Quizzes

1. Edit `backend/data/quizzes.json`
2. Add new quiz object:

```json
{
  "id": "quiz_3",
  "title": "Biology Quiz",
  "description": "Test your biology knowledge",
  "questions": [
    {
      "id": 1,
      "question": "What is the basic unit of life?",
      "options": ["Atom", "Cell", "Molecule", "Organ"],
      "correctAnswer": 1,
      "category": "Biology",
      "difficulty": "easy"
    }
  ],
  "timePerQuestion": 30,
  "totalQuestions": 1
}
```

3. Refresh browser to see new quiz

### Modifying Colors

1. Edit `frontend/src/styles/index.css`
2. Change CSS variables:

```css
:root {
  --primary-color: #your-color-here;
  --secondary-color: #another-color;
  /* ... */
}
```

### Changing Timer Duration

1. Edit `backend/data/quizzes.json`
2. Modify `timePerQuestion`:

```json
{
  "timePerQuestion": 45,  // Changed from 30 to 45 seconds
  ...
}
```

### Customizing Questions

1. Edit question in `backend/data/quizzes.json`
2. Modify any field:
   - `question`: The question text
   - `options`: Array of 4 answer choices
   - `correctAnswer`: Index of correct option (0, 1, 2, or 3)
   - `category`: Question category
   - `difficulty`: 'easy', 'medium', or 'hard'

---

## TROUBLESHOOTING

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Option 1: Use different port
# Edit backend/.env and change PORT=5001

# Option 2: Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue: Frontend shows "Cannot connect to API"

**Solution:**
1. Verify backend is running: `http://localhost:5000/api/health`
2. Check frontend `.env` file has correct API URL
3. Check browser console for errors (F12)
4. Restart both servers

### Issue: Quizzes not loading

**Solution:**
1. Check `backend/data/quizzes.json` exists
2. Verify JSON syntax is valid (use JSON validator)
3. Restart backend server
4. Check console for file read errors

### Issue: Dark mode not working

**Solution:**
1. Clear browser localStorage
2. Open DevTools (F12) → Application → Storage → Clear all
3. Refresh page
4. Try dark mode toggle again

### Issue: Questions not randomized

**Solution:**
- This is normal - refresh or retake quiz
- Questions shuffle every time you start quiz
- Server-side randomization uses Fisher-Yates algorithm

### Issue: Timer not counting down

**Solution:**
1. Check browser console for errors
2. Ensure JavaScript is enabled
3. Try different browser
4. Restart frontend server

---

## NEXT STEPS & ENHANCEMENT IDEAS

### Easy Additions:
- [ ] Add more quizzes to `quizzes.json`
- [ ] Change colors in `index.css`
- [ ] Modify timer duration per quiz
- [ ] Add custom fonts

### Medium Complexity:
- [ ] Add question images/media
- [ ] Create admin quiz editor
- [ ] Add quiz categories filter
- [ ] Implement difficulty filter
- [ ] Add sound effects (mute-able)

### Advanced Features:
- [ ] User authentication (sign up/login)
- [ ] MongoDB for persistent storage
- [ ] Leaderboard system
- [ ] Question bank management
- [ ] Analytics dashboard
- [ ] Export results as PDF
- [ ] Mobile app (React Native)

---

## FILE LOCATIONS REFERENCE

### Important Files:

| File | Purpose | Location |
|------|---------|----------|
| Quiz Data | Questions database | `backend/data/quizzes.json` |
| Environment | Config variables | `backend/.env` |
| API Routes | Endpoints definition | `backend/routes/quizRoutes.js` |
| Main App | React root component | `frontend/src/App.js` |
| Global Styles | CSS variables & base styles | `frontend/src/styles/index.css` |
| API Service | API calls | `frontend/src/utils/api.js` |

---

## QUICK REFERENCE COMMANDS

```bash
# Backend commands
cd backend
npm install          # Install dependencies
npm run dev          # Start development server
npm start            # Start production server
npm test             # Run tests (if configured)

# Frontend commands
cd frontend
npm install          # Install dependencies
npm start            # Start development server
npm run build        # Create production build
npm test             # Run tests
npm run eject        # Eject from create-react-app (irreversible!)

# Utility commands
# Windows - Kill process on port 5000
taskkill /PID <PID> /F

# Mac/Linux - Kill process on port 5000
kill -9 $(lsof -t -i:5000)

# Clear npm cache
npm cache clean --force

# Update npm
npm install -g npm@latest

# Check dependencies for updates
npm outdated
```

---

## PRODUCTION DEPLOYMENT

### Prepare for Deployment:

#### Backend:
1. Update `.env` for production
2. Set `NODE_ENV=production`
3. Update `CLIENT_URL` to production frontend
4. Test all endpoints

#### Frontend:
1. Run `npm run build`
2. Contents of `build/` folder can be deployed
3. Configure web server to serve `index.html` for all routes
4. Update `REACT_APP_API_URL` if needed

### Deployment Platforms:

**Backend:**
- Heroku, AWS (EC2), DigitalOcean, Render

**Frontend:**
- Vercel (easiest), Netlify, GitHub Pages

---

## SUPPORT & RESOURCES

### Learning Resources:
- React Docs: https://react.dev
- Express Docs: https://expressjs.com
- CSS Tricks: https://css-tricks.com
- MDN Web Docs: https://developer.mozilla.org

### Tools:
- JSON Validator: https://jsonlint.com
- API Tester: Postman, Insomnia
- Browser DevTools: F12

---

**Happy Quizzing! 🎉**

For more details, see:
- `README.md` - Project overview
- `BACKEND.md` - Backend documentation
- `FRONTEND.md` - Frontend documentation
