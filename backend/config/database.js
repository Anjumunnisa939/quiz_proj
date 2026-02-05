// Database Configuration
// This file can be extended to support MongoDB or other databases

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load quiz data from JSON file
const loadQuizData = () => {
  try {
    const dataPath = path.join(__dirname, '../data/quizzes.json');
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading quiz data:', error);
    return { quizzes: [] };
  }
};

export { loadQuizData };
