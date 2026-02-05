// Custom hook for managing quiz state
import { useState, useCallback } from 'react';

const useQuiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isAnswered, setIsAnswered] = useState(false);

  // Record an answer
  const selectAnswer = useCallback((questionId, optionIndex) => {
    setAnswers(prev => {
      const existingAnswer = prev.find(a => a.questionId === questionId);
      if (existingAnswer) {
        return prev.map(a =>
          a.questionId === questionId ? { ...a, selectedOption: optionIndex } : a
        );
      }
      return [...prev, { questionId, selectedOption: optionIndex }];
    });
    setIsAnswered(true);
  }, []);

  // Move to next question
  const nextQuestion = useCallback((totalQuestions) => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setIsAnswered(false);
    }
  }, [currentQuestionIndex]);

  // Move to previous question
  const previousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setIsAnswered(false);
    }
  }, [currentQuestionIndex]);

  // Go to specific question
  const goToQuestion = useCallback((index) => {
    setCurrentQuestionIndex(index);
    setIsAnswered(false);
  }, []);

  // Reset quiz
  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setIsAnswered(false);
  }, []);

  return {
    currentQuestionIndex,
    answers,
    isAnswered,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    resetQuiz
  };
};

export default useQuiz;
