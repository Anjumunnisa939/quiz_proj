# Quiz Master - Modern Quiz Application

A production-ready, full-stack Quiz Application built with **React**, **Node.js + Express**, featuring responsive design, dark/light mode, animations, and accessibility support.

## 🎯 Features

### Core Features
- ✅ **Multiple Quizzes** - Browse and select from various quizzes
- ✅ **Interactive Questions** - Smooth MCQ interface with instant feedback
- ✅ **Real-time Timer** - Countdown timer per question with visual feedback
- ✅ **Progress Tracking** - Visual progress bar and question navigator
- ✅ **Score Calculation** - Detailed score breakdown and performance metrics
- ✅ **Result Analysis** - Comprehensive review of correct/incorrect answers

### UI/UX Features
- ✅ **Responsive Design** - Mobile, tablet, and desktop optimized
- ✅ **Dark/Light Mode** - Theme toggle with persistent storage
- ✅ **Smooth Animations** - CSS3 transitions and loading states
- ✅ **Accessibility** - ARIA labels, keyboard navigation, reduced motion support
- ✅ **Error Handling** - User-friendly error messages and loading states
- ✅ **Modern Design** - Gradients, shadows, rounded corners, and clean UI

### Backend Features
- ✅ **RESTful API** - Clean, well-structured endpoints
- ✅ **CORS Support** - Secure cross-origin requests
- ✅ **Environment Variables** - Flexible configuration
- ✅ **Question Randomization** - Randomized question order
- ✅ **Score Validation** - Server-side answer verification
- ✅ **Error Middleware** - Comprehensive error handling

## 📁 Project Structure

```
quiz_proj/
│
├── backend/                    # Express.js Server
│   ├── config/
│   │   └── database.js        # Database configuration
│   ├── routes/
│   │   └── quizRoutes.js      # API endpoints
│   ├── models/
│   │   └── Quiz.js            # Quiz data model
│   ├── middleware/
│   │   ├── errorHandler.js    # Error handling
│   │   └── corsConfig.js      # CORS settings
│   ├── data/
│   │   └── quizzes.json       # Quiz questions database
│   ├── server.js              # Main server file
│   ├── package.json           # Backend dependencies
│   └── .env                   # Environment variables
│
└── frontend/                  # React Application
    ├── public/
    │   └── index.html         # HTML entry point
    ├── src/
    │   ├── components/
    │   │   ├── StartScreen.js     # Quiz selection screen
    │   │   ├── QuizScreen.js      # Main quiz interface
    │   │   ├── Question.js        # Question component
    │   │   ├── Timer.js           # Countdown timer
    │   │   ├── ProgressBar.js     # Progress indicator
    │   │   ├── ResultScreen.js    # Results & review
    │   │   └── ThemeToggle.js     # Dark/light mode toggle
    │   ├── hooks/
    │   │   ├── useTheme.js        # Theme management hook
    │   │   └── useQuiz.js         # Quiz state hook
    │   ├── styles/
    │   │   ├── index.css          # Global styles
    │   │   ├── App.css            # App layout
    │   │   ├── StartScreen.css    # Start screen styles
    │   │   ├── QuizScreen.css     # Quiz screen styles
    │   │   ├── Question.css       # Question styles
    │   │   ├── Timer.css          # Timer styles
    │   │   ├── ProgressBar.css    # Progress bar styles
    │   │   ├── ResultScreen.css   # Results styles
    │   │   └── ThemeToggle.css    # Theme toggle styles
    │   ├── utils/
    │   │   └── api.js            # API service functions
    │   ├── App.js                # Main app component
    │   └── index.js              # React entry point
    └── package.json             # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 14.0 or higher
- **npm** 6.0 or higher
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

#### 1. Clone/Download the Project
```bash
cd quiz_proj
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (already created with default values)
# You can modify .env file for custom configuration

# Start development server (with auto-reload)
npm run dev

# Or start production server
npm start
```

The backend will run on `http://localhost:5000`

#### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Production build
npm run build
```

The frontend will run on `http://localhost:3000`

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Health Check
**GET** `/health`
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-04T10:30:00Z"
}
```

### Get All Quizzes
**GET** `/quiz/quizzes`

**Response:**
```json
{
  "success": true,
  "message": "Quizzes retrieved successfully",
  "data": [
    {
      "id": "quiz_1",
      "title": "General Knowledge",
      "description": "Test your general knowledge",
      "totalQuestions": 10,
      "timePerQuestion": 30,
      "difficulty": "mixed"
    }
  ]
}
```

### Get Quiz by ID
**GET** `/quiz/:quizId`

**Response:**
```json
{
  "success": true,
  "message": "Quiz retrieved successfully",
  "data": {
    "id": "quiz_1",
    "title": "General Knowledge",
    "description": "Test your general knowledge",
    "timePerQuestion": 30,
    "totalQuestions": 10,
    "questions": [
      {
        "id": 1,
        "question": "What is the capital of France?",
        "options": ["London", "Berlin", "Paris", "Madrid"],
        "category": "Geography",
        "difficulty": "easy"
      }
    ]
  }
}
```

### Submit Quiz Answers
**POST** `/quiz/submit`

**Request Body:**
```json
{
  "quizId": "quiz_1",
  "answers": [
    { "questionId": 1, "selectedOption": 2 },
    { "questionId": 2, "selectedOption": 1 }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Quiz submitted successfully",
  "data": {
    "quizId": "quiz_1",
    "quizTitle": "General Knowledge",
    "totalQuestions": 10,
    "correctAnswers": 8,
    "wrongAnswers": 2,
    "score": 8,
    "percentage": 80,
    "grade": "B",
    "detailedResults": [
      {
        "questionId": 1,
        "question": "What is the capital of France?",
        "userAnswer": "Paris",
        "correctAnswer": "Paris",
        "isCorrect": true,
        "category": "Geography",
        "difficulty": "easy"
      }
    ]
  }
}
```

## 🎨 Features Explained

### 1. **Quiz Selection Screen**
- Browse available quizzes
- See quiz metadata (questions count, time estimate, difficulty)
- Smooth card hover animations
- Loading states for better UX

### 2. **Quiz Interface**
- Displays one question at a time
- Multiple-choice options with A, B, C, D labeling
- Real-time timer with color-coded warnings
- Progress bar showing current position
- Question navigator dots for quick navigation

### 3. **Timer System**
- Per-question countdown
- Visual color changes (Green → Yellow → Red)
- Auto-advance after time's up
- Smooth animations and pulse effects

### 4. **Results Screen**
- Overall score with grade (A, B, C, D, F)
- Visual statistics cards
- Detailed answer review
- Correct/incorrect answers highlighted
- Retake quiz or return to home options

### 5. **Dark/Light Mode**
- Toggle button in header
- Persistent storage (localStorage)
- Smooth transitions
- Accessibility-friendly contrast ratios

### 6. **Responsive Design**
- Mobile-first approach
- Breakpoints: 480px, 768px, 1200px
- Touch-friendly buttons and spacing
- Optimized layouts for all screen sizes

## 🔧 Customization

### Adding New Quizzes
Edit `backend/data/quizzes.json`:

```json
{
  "id": "quiz_3",
  "title": "Your Quiz Title",
  "description": "Description",
  "questions": [
    {
      "id": 1,
      "question": "Question text?",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": 2,
      "category": "Category",
      "difficulty": "easy|medium|hard"
    }
  ],
  "timePerQuestion": 30,
  "totalQuestions": 10
}
```

### Changing Colors
Edit CSS variables in `frontend/src/styles/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
  --success-color: #10b981;
  /* ... more variables */
}
```

### API Configuration
Edit `frontend/src/utils/api.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

## 📊 Grading System

| Grade | Range    | Performance      |
|-------|----------|-----------------|
| A     | 90-100%  | Excellent       |
| B     | 80-89%   | Very Good       |
| C     | 70-79%   | Good            |
| D     | 60-69%   | Fair            |
| F     | 0-59%    | Need Improvement |

## 🔒 Security Features

- ✅ CORS enabled with configurable origins
- ✅ Environment variables for sensitive data
- ✅ Server-side answer validation
- ✅ Error handling without exposing internals
- ✅ Request validation and sanitization

## ♿ Accessibility Features

- ✅ ARIA labels on all interactive elements
- ✅ Semantic HTML structure
- ✅ Keyboard navigation support
- ✅ Color contrast compliance (WCAG AA)
- ✅ Reduced motion support
- ✅ Screen reader friendly

## 🎯 Best Practices Implemented

### Code Quality
- ✅ Clean, readable code with comments
- ✅ Consistent naming conventions
- ✅ DRY principle (Don't Repeat Yourself)
- ✅ Modular component architecture
- ✅ Separation of concerns

### Performance
- ✅ Optimized re-renders with hooks
- ✅ CSS animations (hardware accelerated)
- ✅ Lazy loading considerations
- ✅ Efficient state management

### User Experience
- ✅ Loading states
- ✅ Error boundaries
- ✅ Smooth transitions
- ✅ Intuitive navigation
- ✅ Responsive feedback

## 🚀 Production Deployment

### Backend Deployment (Heroku, AWS, etc.)
```bash
cd backend
npm install --production
npm start
```

### Frontend Deployment (Vercel, Netlify, etc.)
```bash
cd frontend
npm install --production
npm run build
# Deploy the 'build' folder
```

### Environment Variables
Create `.env` files for production:

**Backend `.env`:**
```
NODE_ENV=production
PORT=5000
CLIENT_URL=https://yourdomain.com
```

**Frontend `.env.production`:**
```
REACT_APP_API_URL=https://api.yourdomain.com/api
```

## 🐛 Troubleshooting

### Backend Port Already in Use
```bash
# Change PORT in .env or use a different port
# Or kill the process: lsof -ti:5000 | xargs kill -9
```

### Frontend Won't Connect to Backend
- Check if backend is running on port 5000
- Check CORS settings in `backend/middleware/corsConfig.js`
- Check API URL in `frontend/src/utils/api.js`

### Quiz Data Not Loading
- Verify `backend/data/quizzes.json` exists
- Check file path in `backend/config/database.js`
- Check console for error messages

## 📚 Technologies Used

**Frontend:**
- React 18.2
- React DOM
- Axios (API calls)
- CSS3 (Flexbox, Grid, Animations)

**Backend:**
- Node.js
- Express.js 4.18
- CORS
- UUID (for IDs)
- Dotenv (configuration)

## 📝 License

MIT License - Free to use for personal and commercial projects

## 💡 Future Enhancements

- [ ] User authentication & profiles
- [ ] MongoDB integration for persistent storage
- [ ] Question categories filter
- [ ] Leaderboard system
- [ ] Social sharing
- [ ] Admin dashboard
- [ ] Mobile app (React Native)
- [ ] Question analytics
- [ ] Difficulty-based recommendations

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues or questions, please check the code comments or create an issue.

---

**Built with ❤️ - Quiz Master 2026**
