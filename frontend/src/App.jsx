import React, { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import ThemeToggle from './components/ThemeToggle';
import useTheme from './hooks/useTheme';
import useQuiz from './hooks/useQuiz';
import {
  fetchAllQuizzes,
  fetchQuizById,
  submitQuizAnswers
} from './utils/api';
import './styles/App.css';

const STATES = {
  HOME: 'home',
  LOADING: 'loading',
  QUIZ: 'quiz',
  RESULT: 'result',
  ERROR: 'error'
};

function App() {
  const [appState, setAppState] = useState(STATES.HOME);
  const [quizzes, setQuizzes] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { isDark, toggleTheme } = useTheme();
  const quizState = useQuiz();

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    setIsLoading(true);
    try {
      const data = await fetchAllQuizzes();
      setQuizzes(data);
      setError(null);
    } catch (err) {
      setError('Failed to load quizzes. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectQuiz = async (quizId) => {
    setAppState(STATES.LOADING);
    try {
      const quiz = await fetchQuizById(quizId);
      setCurrentQuiz(quiz);
      quizState.resetQuiz();
      setAppState(STATES.QUIZ);
      setError(null);
    } catch (err) {
      setError('Failed to load quiz. Please try again.');
      setAppState(STATES.HOME);
      console.error(err);
    }
  };

  const handleQuizComplete = async (answers) => {
    setAppState(STATES.LOADING);
    try {
      const result = await submitQuizAnswers(currentQuiz.id, answers);
      setQuizResult(result);
      setAppState(STATES.RESULT);
      setError(null);
    } catch (err) {
      setError('Failed to submit quiz. Please try again.');
      setAppState(STATES.QUIZ);
      console.error(err);
    }
  };

  const handleRetakeQuiz = () => {
    quizState.resetQuiz();
    setQuizResult(null);
    setAppState(STATES.QUIZ);
  };

  const handleBackToHome = () => {
    setAppState(STATES.HOME);
    setCurrentQuiz(null);
    setQuizResult(null);
    quizState.resetQuiz();
    loadQuizzes();
  };

  const handleBackFromQuiz = () => {
    setAppState(STATES.HOME);
    setCurrentQuiz(null);
    quizState.resetQuiz();
  };

  return (
    <div className={`app ${isDark ? 'dark-mode' : 'light-mode'}`}>
      <header className="app-header">
        <div className="header-content">
          <h1 className="header-title">Quiz Master 🎯</h1>
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner" role="alert">
            <span>❌ {error}</span>
            <button
              className="error-close"
              onClick={() => setError(null)}
              aria-label="Close error message"
            >
              ✕
            </button>
          </div>
        )}

        {appState === STATES.HOME && (
          <StartScreen
            quizzes={quizzes}
            onSelectQuiz={handleSelectQuiz}
            isLoading={isLoading}
          />
        )}

        {appState === STATES.LOADING && (
          <div className="loading-container">
            <div className="spinner" />
            <p>Loading...</p>
          </div>
        )}

        {appState === STATES.QUIZ && currentQuiz && (
          <QuizScreen
            quiz={currentQuiz}
            onComplete={handleQuizComplete}
            onBack={handleBackFromQuiz}
            currentQuestionIndex={quizState.currentQuestionIndex}
            answers={quizState.answers}
            selectAnswer={quizState.selectAnswer}
            nextQuestion={quizState.nextQuestion}
            previousQuestion={quizState.previousQuestion}
          />
        )}

        {appState === STATES.RESULT && quizResult && (
          <ResultScreen
            result={quizResult}
            onRestart={handleRetakeQuiz}
            onBackToHome={handleBackToHome}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Quiz Master. Made with ❤️</p>
      </footer>
    </div>
  );
}

export default App;
