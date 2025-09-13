import React, { useState, memo } from 'react';
import { categories, moods } from '../../data/activities';
import { Clock, Edit3, Trash2 } from 'lucide-react';
import TimeSlotPicker from './TimeSlotPicker';
import MoodSelector from './MoodSelector';
import './ScheduleItem.css';

const ScheduleItem = memo((props) => {
  const { 
    activity, 
    day, 
    isEditing, 
    onEdit, 
    onSave, 
    onRemove, 
    onMoodChange
  } = props;
  const [selectedTime, setSelectedTime] = useState(activity.scheduledTime || '09:00');
  const [showMoodSelector, setShowMoodSelector] = useState(false);

  const category = categories.find(c => c.id === activity.category);
  const currentMood = moods.find(m => m.id === activity.mood);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) return `${minutes}m`;
    if (remainingMinutes === 0) return `${hours}h`;
    return `${hours}h ${remainingMinutes}m`;
  };

  const handleTimeChange = (time) => {
    setSelectedTime(time);
  };

  const handleSaveTime = () => {
    onSave(selectedTime);
  };

  const handleMoodChange = (mood) => {
    onMoodChange(mood);
    setShowMoodSelector(false);
  };

  return (
    <div className="schedule-item">
      <div className="item-header">
        <div className="time-section">
          {isEditing ? (
            <TimeSlotPicker
              selectedTime={selectedTime}
              onTimeChange={handleTimeChange}
              onSave={handleSaveTime}
              availableSlots={activity.timeSlots || ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']}
            />
          ) : (
            <div className="time-display">
              <Clock size={14} />
              <span>{activity.scheduledTime || '09:00'}</span>
            </div>
          )}
        </div>
        
        <div className="item-actions">
          {!isEditing && (
            <button
              onClick={onEdit}
              className="edit-btn"
              aria-label={`Edit ${activity.title} time`}
            >
              <Edit3 size={14} />
            </button>
          )}
          <button
            onClick={onRemove}
            className="remove-btn"
            aria-label={`Remove ${activity.title} from schedule`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="item-content">
        <div className="activity-info">
          <div className="activity-header">
            <h4 className="activity-title">{activity.title}</h4>
            <div className="category-indicator" style={{backgroundColor: category?.color}}>
              {category?.icon}
            </div>
          </div>
          
          <p className="activity-description">{activity.description}</p>
          
          <div className="activity-meta">
            <span className="duration">
              {formatDuration(activity.duration)}
            </span>
            <span className="category-name">{category?.name}</span>
          </div>
        </div>

        <div className="mood-section">
          <div className="current-mood">
            <button
              onClick={() => setShowMoodSelector(!showMoodSelector)}
              className="mood-button"
              style={{backgroundColor: currentMood?.color || '#6366f1'}}
              aria-label={`Current mood: ${currentMood?.name}. Click to change`}
            >
              {currentMood?.icon || '😊'}
            </button>
            {showMoodSelector && (
              <MoodSelector
                currentMood={activity.mood}
                onMoodChange={handleMoodChange}
                onClose={() => setShowMoodSelector(false)}
              />
            )}
          </div>
        </div>
      </div>

      <div className="item-footer">
        <div className="activity-tags">
          {activity.tags.slice(0, 2).map(tag => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
          {activity.tags.length > 2 && (
            <span className="tag-more">+{activity.tags.length - 2}</span>
          )}
        </div>
      </div>
    </div>
  );
});

export default ScheduleItem;
