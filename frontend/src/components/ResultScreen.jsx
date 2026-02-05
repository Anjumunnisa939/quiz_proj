// Result Screen Component
import React from 'react';
import '../styles/ResultScreen.css';

const ResultScreen = ({ result, onRestart, onBackToHome }) => {
  if (!result) {
    return <div className="result-loading">Loading results...</div>;
  }

  const {
    quizTitle,
    correctAnswers,
    wrongAnswers,
    totalQuestions,
    percentage,
    grade,
    detailedResults
  } = result;

  const getGradeColor = (grade) => {
    const colors = {
      'A': '#10b981',
      'B': '#3b82f6',
      'C': '#f59e0b',
      'D': '#ef4444',
      'F': '#dc2626'
    };
    return colors[grade] || '#6366f1';
  };

  const getGradeMessage = (grade) => {
    const messages = {
      'A': 'Outstanding! Perfect score! 🌟',
      'B': 'Great job! Very impressive! 👏',
      'C': 'Good effort! Keep practicing! 💪',
      'D': 'Not bad, but try again! 🔄',
      'F': 'Keep learning! You\'ll do better! 📚'
    };
    return messages[grade] || 'Well done!';
  };

  return (
    <div className="result-screen">
      <div className="result-container">
        {/* Score Section */}
        <div className="result-header">
          <h1 className="result-title">Quiz Completed!</h1>
          <div className="result-score-circle" style={{ borderColor: getGradeColor(grade) }}>
            <span className="result-grade" style={{ color: getGradeColor(grade) }}>
              {grade}
            </span>
          </div>
          <p className="result-message">{getGradeMessage(grade)}</p>
        </div>

        {/* Quiz Title */}
        <h2 className="result-quiz-title">{quizTitle}</h2>

        {/* Statistics */}
        <div className="result-stats">
          <div className="stat-box correct">
            <div className="stat-number">{correctAnswers}</div>
            <div className="stat-label">Correct</div>
          </div>
          <div className="stat-box wrong">
            <div className="stat-number">{wrongAnswers}</div>
            <div className="stat-label">Wrong</div>
          </div>
          <div className="stat-box total">
            <div className="stat-number">{totalQuestions}</div>
            <div className="stat-label">Total</div>
          </div>
        </div>

        {/* Percentage Bar */}
        <div className="result-percentage">
          <div className="percentage-bar">
            <div
              className="percentage-fill"
              style={{
                width: `${percentage}%`,
                backgroundColor: getGradeColor(grade)
              }}
            ></div>
          </div>
          <p className="percentage-text">{percentage}% Score</p>
        </div>

        {/* Detailed Results */}
        <div className="detailed-results">
          <h3>Review Your Answers</h3>
          <div className="results-list">
            {detailedResults.map((result, index) => (
              <div
                key={index}
                className={`result-item ${result.isCorrect ? 'correct-answer' : 'wrong-answer'}`}
              >
                <div className="result-item-header">
                  <span className="result-item-number">Q{index + 1}</span>
                  <span className={`result-item-status ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                    {result.isCorrect ? '✓' : '✗'}
                  </span>
                </div>
                <p className="result-item-question">{result.question}</p>
                <div className="result-item-answers">
                  <div className="answer-row">
                    <span className="answer-label">Your Answer:</span>
                    <span className={result.isCorrect ? 'correct-text' : 'incorrect-text'}>
                      {result.userAnswer}
                    </span>
                  </div>
                  {!result.isCorrect && (
                    <div className="answer-row">
                      <span className="answer-label">Correct Answer:</span>
                      <span className="correct-text">{result.correctAnswer}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button className="btn btn-primary" onClick={onRestart} aria-label="Restart quiz">
            🔄 Retake Quiz
          </button>
          <button className="btn btn-secondary" onClick={onBackToHome} aria-label="Go back to home">
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
