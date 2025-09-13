import React, { useEffect, useRef } from 'react';
import { moods } from '../../data/activities';
import './MoodSelector.css';

const MoodSelector = ({ currentMood, onMoodChange, onClose }) => {
  const selectorRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectorRef.current && !selectorRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [onClose]);

  const availableMoods = moods.filter(mood => mood.id !== 'all');

  return (
    <div className="mood-selector" ref={selectorRef}>
      <div className="mood-selector-header">
        <span>Choose Mood</span>
      </div>
      
      <div className="mood-options">
        {availableMoods.map(mood => (
          <button
            key={mood.id}
            onClick={() => onMoodChange(mood.id)}
            className={`mood-option ${currentMood === mood.id ? 'selected' : ''}`}
            style={{
              backgroundColor: mood.color,
              opacity: currentMood === mood.id ? 1 : 0.8
            }}
            aria-label={`Set mood to ${mood.name}`}
            title={mood.name}
          >
            <span className="mood-emoji">{mood.icon}</span>
            <span className="mood-label">{mood.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;
