// Quiz API Routes
import express from 'express';
import Quiz from '../models/Quiz.js';

const router = express.Router();

/**
 * GET /api/quiz/quizzes
 * Get all available quizzes
 */
router.get('/quizzes', (req, res) => {
  try {
    const quizzes = Quiz.getAllQuizzes();
    res.status(200).json({
      success: true,
      message: 'Quizzes retrieved successfully',
      data: quizzes
    });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving quizzes',
      error: error.message
    });
  }
});

/**
 * GET /api/quiz/:quizId
 * Get quiz by ID with questions
 */
router.get('/:quizId', (req, res) => {
  try {
    const { quizId } = req.params;
    const quiz = Quiz.getQuizById(quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found',
        status: 404
      });
    }

    res.status(200).json({
      success: true,
      message: 'Quiz retrieved successfully',
      data: quiz
    });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving quiz',
      error: error.message
    });
  }
});

/**
 * POST /api/quiz/submit
 * Submit quiz answers and get score
 * Body: { quizId, answers: [{ questionId, selectedOption }] }
 */
router.post('/submit', (req, res) => {
  try {
    const { quizId, answers } = req.body;

    // Validation
    if (!quizId || !answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request. quizId and answers array are required.',
        status: 400
      });
    }

    if (answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one answer is required.',
        status: 400
      });
    }

    const result = Quiz.calculateScore(quizId, answers);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found',
        status: 404
      });
    }

    res.status(200).json({
      success: true,
      message: 'Quiz submitted successfully',
      data: result
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting quiz',
      error: error.message
    });
  }
});

/**
 * POST /api/quiz/validate-answer
 * Validate a single answer (optional)
 * Body: { quizId, questionId, selectedOption }
 */
router.post('/validate-answer', (req, res) => {
  try {
    const { quizId, questionId, selectedOption } = req.body;

    if (!quizId || questionId === undefined || selectedOption === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
        status: 400
      });
    }

    const result = Quiz.calculateScore(quizId, [{ questionId, selectedOption }]);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found',
        status: 404
      });
    }

    const isCorrect = result.detailedResults[0]?.isCorrect || false;

    res.status(200).json({
      success: true,
      message: 'Answer validated',
      data: {
        isCorrect,
        correctAnswer: result.detailedResults[0]?.correctAnswer
      }
    });
  } catch (error) {
    console.error('Error validating answer:', error);
    res.status(500).json({
      success: false,
      message: 'Error validating answer',
      error: error.message
    });
  }
});

export default router;
