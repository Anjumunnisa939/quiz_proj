// Main Express Server
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import quizRoutes from './routes/quizRoutes.js';
import { corsOptions } from './middleware/corsConfig.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ============ MIDDLEWARE ============

// CORS configuration
app.use(cors(corsOptions));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============ ROUTES ============

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Quiz routes
app.use('/api/quiz', quizRoutes);

// ============ ERROR HANDLING ============

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(globalErrorHandler);

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  Quiz Application Backend Server       ║
║  Running on port ${PORT}               ║
║  Environment: ${process.env.NODE_ENV || 'development'}        ║
║  Client URL: ${process.env.CLIENT_URL || 'http://localhost:3000'}   ║
╚════════════════════════════════════════╝
  `);
});

export default app;
