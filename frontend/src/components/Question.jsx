// Question Component
import React from 'react';
import '../styles/Question.css';

const Question = ({
  question,
  questionNumber,
  totalQuestions,
  onSelectAnswer,
  selectedAnswer,
  isAnswered
}) => {
  if (!question) {
    return <div className="question-loading">Loading question...</div>;
  }

  return (
    <div className="question-container">
      <div className="question-header">
        <span className="question-badge">{question.difficulty?.toUpperCase()}</span>
        <span className="question-category">{question.category}</span>
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="options-container">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`option-button ${
              selectedAnswer === index ? 'selected' : ''
            } ${isAnswered ? 'disabled' : ''}`}
            onClick={() => !isAnswered && onSelectAnswer(index)}
            disabled={isAnswered}
            aria-pressed={selectedAnswer === index}
            aria-label={`Option ${index + 1}: ${option}`}
          >
            <span className="option-index">{String.fromCharCode(65 + index)}</span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;
