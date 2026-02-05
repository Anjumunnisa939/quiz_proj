// Error handling middleware

// 404 Handler
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    status: 404
  });
};

// Global error handler
const globalErrorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message: message,
    status: status,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export { notFoundHandler, globalErrorHandler };
