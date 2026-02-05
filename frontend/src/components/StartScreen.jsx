// Start Quiz Screen
import React from 'react';
import '../styles/StartScreen.css';

const StartScreen = ({ quizzes, onSelectQuiz, isLoading }) => {
  if (isLoading) {
    return (
      <div className="start-screen loading-container">
        <div className="spinner"></div>
        <p>Loading quizzes...</p>
      </div>
    );
  }

  return (
    <div className="start-screen">
      <div className="start-content">
        <div className="start-header">
          <h1 className="app-title">🎯 Quiz Master</h1>
          <p className="app-subtitle">Test Your Knowledge & Challenge Yourself</p>
        </div>

        <div className="quiz-selection">
          <h2>Select a Quiz</h2>
          {quizzes.length === 0 ? (
            <div className="no-quizzes">
              <p>No quizzes available at the moment.</p>
            </div>
          ) : (
            <div className="quiz-cards-container">
              {quizzes.map(quiz => (
                <div key={quiz.id} className="quiz-card">
                  <div className="quiz-card-header">
                    <h3>{quiz.title}</h3>
                    <span className="quiz-difficulty">{quiz.difficulty || 'Mixed'}</span>
                  </div>
                  <p className="quiz-description">{quiz.description}</p>
                  <div className="quiz-stats">
                    <span className="quiz-stat">
                      📝 {quiz.totalQuestions} Questions
                    </span>
                    <span className="quiz-stat">
                      ⏱️ {quiz.timePerQuestion * quiz.totalQuestions} Mins
                    </span>
                  </div>
                  <button
                    className="start-btn"
                    onClick={() => onSelectQuiz(quiz.id)}
                    aria-label={`Start ${quiz.title} quiz`}
                  >
                    Start Quiz
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
