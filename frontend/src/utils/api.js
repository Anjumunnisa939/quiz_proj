// API configuration and service functions
const API_BASE_URL = import.meta.VITE_APP_API_URL || 'http://localhost:5000/api';

// Get all available quizzes
export const fetchAllQuizzes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/quiz/quizzes`);
    if (!response.ok) {
      throw new Error('Failed to fetch quizzes');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    throw error;
  }
};

// Get quiz by ID
export const fetchQuizById = async (quizId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/quiz/${quizId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch quiz');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching quiz:', error);
    throw error;
  }
};

// Submit quiz answers
export const submitQuizAnswers = async (quizId, answers) => {
  try {
    const response = await fetch(`${API_BASE_URL}/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        quizId,
        answers
      })
    });
    if (!response.ok) {
      throw new Error('Failed to submit quiz');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error submitting quiz:', error);
    throw error;
  }
};

// Validate a single answer
export const validateAnswer = async (quizId, questionId, selectedOption) => {
  try {
    const response = await fetch(`${API_BASE_URL}/quiz/validate-answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        quizId,
        questionId,
        selectedOption
      })
    });
    if (!response.ok) {
      throw new Error('Failed to validate answer');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error validating answer:', error);
    throw error;
  }
};
