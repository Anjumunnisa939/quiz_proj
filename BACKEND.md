# Backend Setup Guide

## Directory Structure

```
backend/
├── config/
│   └── database.js          # Database configuration & utilities
├── models/
│   └── Quiz.js              # Quiz model with business logic
├── routes/
│   └── quizRoutes.js        # API route definitions
├── middleware/
│   ├── errorHandler.js      # Error handling middleware
│   └── corsConfig.js        # CORS configuration
├── data/
│   └── quizzes.json         # Quiz questions storage
├── server.js                # Main server file
├── package.json             # Dependencies
├── .env                     # Environment variables
└── .gitignore              # Git ignore file
```

## Configuration

### Environment Variables (.env)

```properties
# Server Configuration
NODE_ENV=development          # development, production
PORT=5000                     # Server port
CLIENT_URL=http://localhost:3000  # Frontend URL for CORS

# Optional: MongoDB Configuration (for future use)
# MONGODB_URI=mongodb://localhost:27017/quiz_app
```

## API Endpoints

### 1. Health Check
```
GET /api/health
```
Checks if server is running.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-04T10:30:00Z"
}
```

### 2. Get All Quizzes
```
GET /api/quiz/quizzes
```
Returns list of available quizzes.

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

### 3. Get Quiz Questions
```
GET /api/quiz/:quizId
```
Returns quiz with randomized questions (without correct answers).

**Parameters:**
- `quizId` (string): The ID of the quiz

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

**Note:** `correctAnswer` field is intentionally hidden for security.

### 4. Submit Quiz Answers
```
POST /api/quiz/submit
```
Validates answers and returns score.

**Request Body:**
```json
{
  "quizId": "quiz_1",
  "answers": [
    {
      "questionId": 1,
      "selectedOption": 2
    },
    {
      "questionId": 2,
      "selectedOption": 1
    }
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

### 5. Validate Single Answer (Optional)
```
POST /api/quiz/validate-answer
```
Validates a single answer without full submission.

**Request Body:**
```json
{
  "quizId": "quiz_1",
  "questionId": 1,
  "selectedOption": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Answer validated",
  "data": {
    "isCorrect": true,
    "correctAnswer": "Paris"
  }
}
```

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error description",
  "status": 400
}
```

### Common HTTP Status Codes
- `200`: Success
- `400`: Bad Request (invalid input)
- `404`: Not Found (quiz/resource not found)
- `500`: Server Error

### Error Examples

**Invalid Request:**
```json
{
  "success": false,
  "message": "Invalid request. quizId and answers array are required.",
  "status": 400
}
```

**Quiz Not Found:**
```json
{
  "success": false,
  "message": "Quiz not found",
  "status": 404
}
```

## Model Structure

### Quiz Model (Quiz.js)

**Key Methods:**

1. **`getAllQuizzes()`**
   - Returns: Array of quiz summaries (without questions)
   - Use: For quiz selection screen

2. **`getQuizById(quizId)`**
   - Parameters: Quiz ID
   - Returns: Complete quiz with randomized questions
   - Use: For starting a quiz

3. **`calculateScore(quizId, answers)`**
   - Parameters: Quiz ID and array of answers
   - Returns: Score breakdown and detailed results
   - Use: For result calculation

4. **`getGrade(percentage)`**
   - Parameters: Percentage score
   - Returns: Grade (A, B, C, D, F)
   - Use: For grading

5. **`shuffleArray(array)`**
   - Parameters: Array to shuffle
   - Returns: Shuffled array
   - Use: For randomizing question order

## Adding New Quizzes

Edit `backend/data/quizzes.json`:

```json
{
  "quizzes": [
    {
      "id": "quiz_3",
      "title": "History Quiz",
      "description": "Test your history knowledge",
      "questions": [
        {
          "id": 1,
          "question": "In what year did World War II end?",
          "options": ["1943", "1944", "1945", "1946"],
          "correctAnswer": 2,
          "category": "History",
          "difficulty": "easy"
        }
      ],
      "timePerQuestion": 30,
      "totalQuestions": 1
    }
  ]
}
```

**Question Object Properties:**
- `id` (number): Unique question identifier
- `question` (string): The question text
- `options` (array): Array of 4 answer options
- `correctAnswer` (number): Index of correct option (0-3)
- `category` (string): Question category
- `difficulty` (string): 'easy', 'medium', or 'hard'

## Starting the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Manual Testing with cURL

```bash
# Get all quizzes
curl http://localhost:5000/api/quiz/quizzes

# Get specific quiz
curl http://localhost:5000/api/quiz/quiz_1

# Submit answers
curl -X POST http://localhost:5000/api/quiz/submit \
  -H "Content-Type: application/json" \
  -d '{
    "quizId": "quiz_1",
    "answers": [
      {"questionId": 1, "selectedOption": 2}
    ]
  }'
```

## CORS Configuration

Edit `backend/middleware/corsConfig.js`:

```javascript
const corsOptions = {
  origin: 'http://localhost:3000',  // Frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200
};
```

## Logging

All requests are logged to console:
```
2026-02-04T10:30:00 - GET /api/quiz/quizzes
2026-02-04T10:30:01 - POST /api/quiz/submit
```

## Performance Tips

1. **Question Randomization**: Questions are shuffled per request, preventing pattern learning
2. **No Client-Side Answers**: Correct answers are never sent to frontend (security)
3. **Server-Side Validation**: All answers validated on server
4. **Efficient Data Structure**: Quizzes loaded and shuffled in-memory

## Security Best Practices

1. ✅ Never expose correct answers to client
2. ✅ Validate all input on server
3. ✅ Use CORS for origin validation
4. ✅ Use environment variables for config
5. ✅ Implement request logging
6. ✅ Handle errors gracefully

## MongoDB Integration (Future)

To use MongoDB instead of JSON:

1. Install mongoose:
   ```bash
   npm install mongoose
   ```

2. Update `backend/config/database.js`:
   ```javascript
   import mongoose from 'mongoose';
   
   const connectDB = async () => {
     try {
       await mongoose.connect(process.env.MONGODB_URI);
       console.log('MongoDB connected');
     } catch (error) {
       console.error('MongoDB connection failed:', error);
     }
   };
   
   export { connectDB };
   ```

3. Create models in `backend/models/`

## Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Change `CLIENT_URL` to production frontend URL
- [ ] Add `MONGODB_URI` if using MongoDB
- [ ] Test all API endpoints
- [ ] Enable HTTPS
- [ ] Setup error logging
- [ ] Configure rate limiting (future)
- [ ] Setup database backups

---

**Backend Documentation - Quiz Master 2026**
