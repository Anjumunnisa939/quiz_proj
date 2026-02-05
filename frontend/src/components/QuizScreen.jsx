import React, { useState, useEffect } from 'react';
import Question from './Question';
import Timer from './Timer';
import ProgressBar from './ProgressBar';
import '../styles/QuizScreen.css';

const QuizScreen = ({
  quiz,
  onComplete,
  onBack,
  currentQuestionIndex,
  answers,
  selectAnswer,
  nextQuestion,
  previousQuestion
}) => {
  const [timeUp, setTimeUp] = useState(false);

  // 🔒 SAFETY: quiz guard
  if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    return <div className="quiz-loading">Loading quiz...</div>;
  }

  // 🔒 SAFETY: question guard
  const currentQuestion = quiz.questions[currentQuestionIndex] ?? null;

  if (!currentQuestion) {
    return <div className="quiz-loading">Loading question...</div>;
  }

  const currentAnswer = answers.find(
    (a) => a.questionId === currentQuestion.id
  );

  const isLastQuestion =
    currentQuestionIndex === quiz.questions.length - 1;

  // ✅ Called by Timer (NO side-effects here)
  const handleTimeUp = () => {
    setTimeUp((prev) => (prev ? prev : true));
  };

  // ✅ Side-effects live here (React-safe)
  useEffect(() => {
    if (!timeUp) return;

    const timeout = setTimeout(() => {
      if (!isLastQuestion) {
        nextQuestion(quiz.questions.length);
        setTimeUp(false);
      }
    }, 2000);

    return () => clearTimeout(timeout);
  }, [timeUp, isLastQuestion, nextQuestion, quiz.questions.length]);

  const handleSelectAnswer = (optionIndex) => {
    selectAnswer(currentQuestion.id, optionIndex);
  };

  const handleNext = () => {
    if (!currentAnswer) return;

    nextQuestion(quiz.questions.length);
    setTimeUp(false);
  };

  const handleFinish = () => {
    onComplete(answers);
  };

  return (
    <div className="quiz-screen">
      {/* HEADER */}
      <div className="quiz-header">
        <button
          className="back-btn"
          onClick={onBack}
          aria-label="Go back to home"
        >
          ← Back
        </button>

        <h1 className="quiz-title">{quiz.title}</h1>

        <Timer
          duration={quiz.timePerQuestion}
          onTimeUp={handleTimeUp}
          isActive={true}
          isPaused={false}
        />
      </div>

      {/* BODY */}
      <div className="quiz-body">
        <ProgressBar
          current={currentQuestionIndex + 1}
          total={quiz.questions.length}
        />

        {timeUp && (
          <div className="time-up-banner" role="alert">
            ⏰ Time&apos;s up! Moving to next question...
          </div>
        )}

        <Question
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={quiz.questions.length}
          onSelectAnswer={handleSelectAnswer}
          selectedAnswer={currentAnswer?.selectedOption}
          isAnswered={!!currentAnswer}
        />
      </div>

      {/* FOOTER */}
      <div className="quiz-footer">
        <button
          className="nav-btn prev-btn"
          onClick={previousQuestion}
          disabled={currentQuestionIndex === 0}
          aria-label="Previous question"
        >
          ← Previous
        </button>

        <div className="question-navigator">
          {quiz.questions.map((question, index) => (
            <button
              key={question.id}
              className={`question-dot ${
                index === currentQuestionIndex ? 'active' : ''
              } ${
                answers.find(
                  (a) => a.questionId === question.id
                )
                  ? 'answered'
                  : ''
              }`}
              aria-label={`Question ${index + 1}`}
              title={`Q${index + 1}`}
              disabled
            />
          ))}
        </div>

        {isLastQuestion ? (
          <button
            className="nav-btn finish-btn"
            onClick={handleFinish}
            disabled={quiz.questions.length !== answers.length}
            aria-label="Finish quiz"
          >
            Finish 🎉
          </button>
        ) : (
          <button
            className="nav-btn next-btn"
            onClick={handleNext}
            disabled={!currentAnswer}
            aria-label="Next question"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;
