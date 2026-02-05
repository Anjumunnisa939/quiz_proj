// Timer component with animation
import React, { useState, useEffect } from 'react';
import '../styles/Timer.css';

const Timer = ({ duration, onTimeUp, isActive, isPaused = false }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive || isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, isPaused, onTimeUp]);

  // Calculate percentage for progress ring
  const percentage = (timeLeft / duration) * 100;
  
  // Determine color based on time left
  const getColorClass = () => {
    if (percentage > 50) return 'timer-safe';
    if (percentage > 25) return 'timer-warning';
    return 'timer-danger';
  };

  return (
    <div className={`timer-container ${getColorClass()}`}>
      <svg className="timer-circle" viewBox="0 0 200 200">
        <circle className="timer-background" cx="100" cy="100" r="90" />
        <circle
          className="timer-progress"
          cx="100"
          cy="100"
          r="90"
          style={{
            strokeDashoffset: `${565 - (565 * percentage) / 100}`
          }}
        />
      </svg>
      <div className="timer-text">
        <span className="timer-value">{timeLeft}</span>
        <span className="timer-label">sec</span>
      </div>
    </div>
  );
};

export default Timer;
