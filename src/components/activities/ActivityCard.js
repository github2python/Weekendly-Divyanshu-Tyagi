import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { categories, moods } from '../../data/activities';
import { Clock, Plus, Heart, Star, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import './ActivityCard.css';

const ActivityCard = ({ activity, viewMode = 'grid' }) => {
  const { addToSchedule, setSelectedActivity } = useAppContext();
  const [selectedDay, setSelectedDay] = useState('');
  const [showDetails, setShowDetails] = useState(false);

  const category = categories.find(c => c.id === activity.category);
  const moodColors = activity.mood.map(m => {
    const mood = moods.find(mood => mood.id === m);
    return mood ? mood.color : '#6366f1';
  });

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) {
      return `${minutes}m`;
    } else if (remainingMinutes === 0) {
      return `${hours}h`;
    } else {
      return `${hours}h ${remainingMinutes}m`;
    }
  };

  const handleAddToSchedule = (day) => {
    addToSchedule(day, activity);
    toast.success(`Added "${activity.title}" to ${day.charAt(0).toUpperCase() + day.slice(1)}!`, {
      icon: '✅',
    });
    setSelectedDay('');
  };

  const handleQuickAdd = (day) => {
    setSelectedDay(day);
    setTimeout(() => handleAddToSchedule(day), 100);
  };

  const handleCardClick = () => {
    setSelectedActivity(activity);
    setShowDetails(true);
  };

  if (viewMode === 'list') {
    return (
      <div className="activity-card list-view" onClick={handleCardClick} role="button" tabIndex={0}>
        <div className="card-image-container">
          <img 
            src={activity.image} 
            alt={activity.title}
            className="card-image"
            loading="lazy"
          />
          <div className="category-badge" style={{backgroundColor: category?.color}}>
            {category?.icon}
          </div>
        </div>
        
        <div className="card-content">
          <div className="card-main-info">
            <h3 className="card-title">{activity.title}</h3>
            <p className="card-description">{activity.description}</p>
            
            <div className="card-meta">
              <div className="meta-item">
                <Clock size={14} />
                <span>{formatDuration(activity.duration)}</span>
              </div>
              <div className="meta-item">
                <Users size={14} />
                <span>{category?.name}</span>
              </div>
            </div>
          </div>
          
          <div className="card-actions">
            <div className="mood-indicators">
              {activity.mood.slice(0, 3).map((mood, index) => {
                const moodData = moods.find(m => m.id === mood);
                return moodData ? (
                  <span 
                    key={mood}
                    className="mood-indicator"
                    style={{backgroundColor: moodData.color}}
                    title={moodData.name}
                  >
                    {moodData.icon}
                  </span>
                ) : null;
              })}
            </div>
            
            <div className="add-buttons">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleQuickAdd('saturday');
                }}
                className="add-btn saturday"
                aria-label={`Add ${activity.title} to Saturday`}
              >
                <Plus size={14} />
                Sat
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleQuickAdd('sunday');
                }}
                className="add-btn sunday"
                aria-label={`Add ${activity.title} to Sunday`}
              >
                <Plus size={14} />
                Sun
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="activity-card grid-view" onClick={handleCardClick} role="button" tabIndex={0}>
      <div className="card-image-container">
        <img 
          src={activity.image} 
          alt={activity.title}
          className="card-image"
          loading="lazy"
        />
        <div className="image-overlay">
          <div className="category-badge" style={{backgroundColor: category?.color}}>
            {category?.icon} {category?.name}
          </div>
          <button 
            className="favorite-btn"
            onClick={(e) => {
              e.stopPropagation();
              toast('Favorites feature coming soon!', { icon: '💜' });
            }}
            aria-label={`Add ${activity.title} to favorites`}
          >
            <Heart size={16} />
          </button>
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{activity.title}</h3>
          <div className="card-rating">
            <Star size={12} fill="currentColor" />
            <span>4.8</span>
          </div>
        </div>
        
        <p className="card-description">{activity.description}</p>
        
        <div className="card-meta">
          <div className="meta-item">
            <Clock size={14} />
            <span>{formatDuration(activity.duration)}</span>
          </div>
          <div className="mood-indicators">
            {activity.mood.slice(0, 3).map((mood, index) => {
              const moodData = moods.find(m => m.id === mood);
              return moodData ? (
                <span 
                  key={mood}
                  className="mood-indicator"
                  style={{backgroundColor: moodData.color}}
                  title={moodData.name}
                >
                  {moodData.icon}
                </span>
              ) : null;
            })}
            {activity.mood.length > 3 && (
              <span className="mood-more">+{activity.mood.length - 3}</span>
            )}
          </div>
        </div>
        
        <div className="card-actions">
          <div className="add-buttons">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuickAdd('saturday');
              }}
              className="add-btn saturday"
              aria-label={`Add ${activity.title} to Saturday`}
            >
              <Plus size={14} />
              Saturday
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuickAdd('sunday');
              }}
              className="add-btn sunday"
              aria-label={`Add ${activity.title} to Sunday`}
            >
              <Plus size={14} />
              Sunday
            </button>
          </div>
        </div>
      </div>
      
      <div className="card-tags">
        {activity.tags.slice(0, 3).map(tag => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ActivityCard;
