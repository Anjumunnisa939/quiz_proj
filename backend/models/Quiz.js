// Quiz Model (Data manipulation layer)
import { v4 as uuidv4 } from 'uuid';
import { loadQuizData } from '../config/database.js';

class Quiz {
  // Get all available quizzes
  static getAllQuizzes() {
    const data = loadQuizData();
    return data.quizzes.map(quiz => ({
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      totalQuestions: quiz.totalQuestions,
      timePerQuestion: quiz.timePerQuestion,
      difficulty: quiz.difficulty || 'mixed'
    }));
  }

  // Get quiz by ID with questions
  static getQuizById(quizId) {
    const data = loadQuizData();
    const quiz = data.quizzes.find(q => q.id === quizId);
    
    if (!quiz) {
      return null;
    }

    // Randomize questions
    const shuffledQuestions = this.shuffleArray([...quiz.questions]);

    return {
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      timePerQuestion: quiz.timePerQuestion,
      totalQuestions: quiz.totalQuestions,
      questions: shuffledQuestions.map(q => ({
        id: q.id,
        question: q.question,
        options: q.options,
        category: q.category,
        difficulty: q.difficulty
        // Note: correctAnswer is NOT sent to frontend
      }))
    };
  }

  // Calculate score
  static calculateScore(quizId, answers) {
    const data = loadQuizData();
    const quiz = data.quizzes.find(q => q.id === quizId);

    if (!quiz) {
      return null;
    }

    let score = 0;
    const detailedResults = [];

    answers.forEach(answer => {
      const question = quiz.questions.find(q => q.id === answer.questionId);
      
      if (question) {
        const isCorrect = question.correctAnswer === answer.selectedOption;
        
        if (isCorrect) {
          score++;
        }

        detailedResults.push({
          questionId: answer.questionId,
          question: question.question,
          userAnswer: question.options[answer.selectedOption],
          correctAnswer: question.options[question.correctAnswer],
          isCorrect: isCorrect,
          category: question.category,
          difficulty: question.difficulty
        });
      }
    });

    const percentage = Math.round((score / quiz.questions.length) * 100);

    return {
      quizId: quiz.id,
      quizTitle: quiz.title,
      totalQuestions: quiz.questions.length,
      correctAnswers: score,
      wrongAnswers: quiz.questions.length - score,
      score: score,
      percentage: percentage,
      grade: this.getGrade(percentage),
      detailedResults: detailedResults
    };
  }

  // Utility: Get grade based on percentage
  static getGrade(percentage) {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
  }

  // Utility: Shuffle array (Fisher-Yates algorithm)
  static shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
}

export default Quiz;
