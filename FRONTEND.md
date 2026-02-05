# Frontend Setup Guide

## Directory Structure

```
frontend/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── StartScreen.js         # Quiz selection
│   │   ├── QuizScreen.js          # Main quiz view
│   │   ├── Question.js            # Question display
│   │   ├── Timer.js               # Countdown timer
│   │   ├── ProgressBar.js         # Progress indicator
│   │   ├── ResultScreen.js        # Results & review
│   │   └── ThemeToggle.js         # Theme switcher
│   ├── hooks/
│   │   ├── useTheme.js           # Theme management
│   │   └── useQuiz.js            # Quiz state management
│   ├── styles/
│   │   ├── index.css             # Global styles & variables
│   │   ├── App.css               # App layout
│   │   ├── StartScreen.css       # Start screen styles
│   │   ├── QuizScreen.css        # Quiz screen styles
│   │   ├── Question.css          # Question styles
│   │   ├── Timer.css             # Timer styles
│   │   ├── ProgressBar.css       # Progress bar styles
│   │   ├── ResultScreen.css      # Results styles
│   │   └── ThemeToggle.css       # Theme toggle styles
│   ├── utils/
│   │   └── api.js                # API service functions
│   ├── App.js                    # Main App component
│   └── index.js                  # React entry point
└── package.json                  # Dependencies
```

## Component Overview

### 1. **App.js** (Main Component)
Central component managing app state and navigation.

**Key Features:**
- State management (home, quiz, result, loading)
- Quiz selection and fetching
- Answer submission
- Error handling
- Theme integration

**States:**
```javascript
const STATES = {
  HOME: 'home',           // Quiz selection
  LOADING: 'loading',     // Loading state
  QUIZ: 'quiz',          // Taking quiz
  RESULT: 'result',      // Results screen
  ERROR: 'error'         // Error state
};
```

### 2. **StartScreen.js**
Quiz selection and information display.

**Props:**
- `quizzes` (array): List of available quizzes
- `onSelectQuiz` (function): Callback when quiz selected
- `isLoading` (boolean): Loading state

**Features:**
- Quiz card display
- Quiz metadata (questions, time, difficulty)
- Animated cards on hover
- Responsive grid layout

### 3. **QuizScreen.js**
Main quiz interface with all components.

**Props:**
- `quiz` (object): Quiz data with questions
- `onComplete` (function): Callback on quiz finish
- `onBack` (function): Callback to return home
- `currentQuestionIndex` (number): Current question
- `answers` (array): User answers array
- `selectAnswer` (function): Answer selection callback
- `nextQuestion` (function): Move to next question
- `previousQuestion` (function): Move to previous question

**Features:**
- Integrated timer, progress bar, questions
- Navigation between questions
- Question dot navigator
- Time-up handling

### 4. **Question.js**
Single question display component.

**Props:**
- `question` (object): Question data
- `onSelectAnswer` (function): Option selection callback
- `selectedAnswer` (number): Current selection (0-3)
- `isAnswered` (boolean): Whether answered

**Features:**
- MCQ options with labels (A, B, C, D)
- Visual feedback on selection
- Disabled state after answering
- Category and difficulty badges

### 5. **Timer.js**
Countdown timer with visual progress.

**Props:**
- `duration` (number): Timer duration in seconds
- `onTimeUp` (function): Callback when time expires
- `isActive` (boolean): Timer running state
- `isPaused` (boolean): Pause state

**Features:**
- Circular progress indicator
- Color-coded warnings (Green → Yellow → Red)
- Pulse animation on danger
- Accessibility with ARIA

### 6. **ProgressBar.js**
Question progress indicator.

**Props:**
- `current` (number): Current question number
- `total` (number): Total questions

**Features:**
- Percentage display
- Smooth fill animation
- Question counter
- Gradient styling

### 7. **ResultScreen.js**
Results display and answer review.

**Props:**
- `result` (object): Score and detailed results
- `onRestart` (function): Callback to retake quiz
- `onBackToHome` (function): Callback to home

**Features:**
- Grade display with color coding
- Statistics cards (correct, wrong, total)
- Detailed answer review
- Correct/incorrect highlighting
- Action buttons

### 8. **ThemeToggle.js**
Dark/Light mode switcher.

**Props:**
- `isDark` (boolean): Current theme
- `onToggle` (function): Theme toggle callback

**Features:**
- Animated button
- Persistent storage
- Smooth transitions

## Hooks Overview

### useTheme Hook

```javascript
const { isDark, toggleTheme } = useTheme();
```

**Features:**
- Dark/light mode management
- localStorage persistence
- Document class updates
- Smooth transitions

**Returns:**
- `isDark` (boolean): Current theme
- `toggleTheme` (function): Toggle theme

### useQuiz Hook

```javascript
const {
  currentQuestionIndex,
  answers,
  isAnswered,
  selectAnswer,
  nextQuestion,
  previousQuestion,
  goToQuestion,
  resetQuiz
} = useQuiz();
```

**Features:**
- Quiz state management
- Answer tracking
- Question navigation
- State reset

**Returns:**
- `currentQuestionIndex`: Current question
- `answers`: Array of answers
- `isAnswered`: Current question answered
- `selectAnswer(id, option)`: Record answer
- `nextQuestion(total)`: Move next
- `previousQuestion()`: Move previous
- `goToQuestion(index)`: Jump to question
- `resetQuiz()`: Reset state

## API Integration (api.js)

### Available Functions

```javascript
// Get all quizzes
fetchAllQuizzes()
  .then(quizzes => {...})
  .catch(error => {...})

// Get quiz by ID
fetchQuizById(quizId)
  .then(quiz => {...})
  .catch(error => {...})

// Submit answers
submitQuizAnswers(quizId, answers)
  .then(result => {...})
  .catch(error => {...})

// Validate single answer (optional)
validateAnswer(quizId, questionId, selectedOption)
  .then(validation => {...})
  .catch(error => {...})
```

### API Configuration

Edit `frontend/src/utils/api.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

Create `.env` file in frontend:
```
REACT_APP_API_URL=http://localhost:5000/api
```

For production:
```
REACT_APP_API_URL=https://api.yourdomain.com/api
```

## Styling System

### CSS Variables (index.css)

**Colors:**
```css
--primary-color: #6366f1
--secondary-color: #ec4899
--success-color: #10b981
--warning-color: #f59e0b
--danger-color: #ef4444
--info-color: #3b82f6
```

**Spacing:**
```css
--spacing-xs: 0.25rem
--spacing-sm: 0.5rem
--spacing-md: 1rem
--spacing-lg: 1.5rem
--spacing-xl: 2rem
--spacing-2xl: 3rem
```

**Typography:**
```css
--font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
--font-size-base: 1rem
--font-size-lg: 1.125rem
--font-size-xl: 1.25rem
--font-size-2xl: 1.5rem
--font-size-3xl: 1.875rem
--font-size-4xl: 2.25rem
```

### Dark Mode

Automatic dark mode classes:
```css
:root.dark-mode {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --text-primary: #f8fafc;
}
```

## Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 768px) { }

/* Mobile */
@media (max-width: 480px) { }
```

## Animation Library

### Available Animations

```css
/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide Up */
@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Pulse (for warnings) */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```

## Development Workflow

### Starting Development Server
```bash
npm start
```

Runs on `http://localhost:3000` with hot reload.

### Building for Production
```bash
npm run build
```

Creates optimized `build` folder.

### Testing
```bash
npm test
```

Runs test suite (can be configured).

## Performance Optimization

### Code Splitting
Components are modular and can be lazy-loaded:
```javascript
const Component = React.lazy(() => import('./Component'));
```

### Memoization
Use React.memo for expensive renders:
```javascript
export default React.memo(Question);
```

### Key Props
Always provide keys in lists:
```javascript
{questions.map((q, idx) => <div key={idx}>{q}</div>)}
```

## Accessibility Features

### ARIA Labels
```jsx
<button aria-label="Start quiz">Start</button>
```

### ARIA Pressed
```jsx
<button aria-pressed={selected}>Option</button>
```

### ARIA Progress
```jsx
<div role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100} />
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## Common Patterns

### Loading State
```jsx
{isLoading ? <LoadingSpinner /> : <Content />}
```

### Error Handling
```jsx
{error && <ErrorBanner message={error} />}
```

### Conditional Rendering
```jsx
{appState === STATES.QUIZ && <QuizScreen />}
```

### Form Submission
```jsx
const handleSubmit = async (data) => {
  try {
    const result = await submitQuizAnswers(quizId, data);
    setResult(result);
  } catch (error) {
    setError(error.message);
  }
};
```

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop 'build' folder to Netlify
```

### Custom Server
```bash
npm run build
# Copy 'build' folder to server
# Configure web server to serve index.html for all routes
```

## Troubleshooting

### White Screen
- Check console for errors
- Verify React DOM mount point exists in index.html
- Check if API URL is correct

### Components Not Showing
- Verify imports are correct
- Check component export statements
- Review CSS classes for typos

### API Errors
- Check if backend is running
- Verify API URL in utils/api.js
- Check browser console Network tab

### Styling Issues
- Clear browser cache
- Check CSS file imports
- Verify class names match CSS selectors

---

**Frontend Documentation - Quiz Master 2026**
