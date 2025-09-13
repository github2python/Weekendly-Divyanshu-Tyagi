import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { format, addDays, startOfWeek, addWeeks } from 'date-fns';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import './WeekendDatePicker.css';

const WeekendDatePicker = () => {
  const { weekendDates, updateWeekendDates } = useAppContext();
  const [showPicker, setShowPicker] = useState(false);
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);

  // Generate weekend options for the next few weeks
  const getWeekendOptions = () => {
    const options = [];
    const today = new Date();
    
    for (let i = -1; i <= 8; i++) { // Previous week + next 8 weeks
      const weekStart = addWeeks(startOfWeek(today, { weekStartsOn: 0 }), i);
      const saturday = addDays(weekStart, 6);
      const sunday = addDays(weekStart, 7);
      
      options.push({
        offset: i,
        saturday: format(saturday, 'yyyy-MM-dd'),
        sunday: format(sunday, 'yyyy-MM-dd'),
        saturdayDisplay: format(saturday, 'MMM d'),
        sundayDisplay: format(sunday, 'MMM d'),
        weekLabel: i === 0 ? 'This Weekend' : 
                  i === 1 ? 'Next Weekend' : 
                  i === -1 ? 'Last Weekend' :
                  i > 1 ? `${i} weeks ahead` : 
                  `${Math.abs(i)} weeks ago`
      });
    }
    
    return options;
  };

  const weekendOptions = getWeekendOptions();
  const currentOption = weekendOptions.find(opt => 
    opt.saturday === weekendDates.saturday && opt.sunday === weekendDates.sunday
  ) || weekendOptions[1]; // Default to "This Weekend"

  const handleWeekendSelect = (option) => {
    updateWeekendDates(option.saturday, option.sunday);
    setShowPicker(false);
  };

  return (
    <div className="weekend-date-picker">
      <button 
        className="date-picker-trigger"
        onClick={() => setShowPicker(!showPicker)}
        aria-label="Select weekend dates"
      >
        <Calendar size={16} />
        <div className="current-weekend">
          <span className="weekend-label">{currentOption?.weekLabel || 'This Weekend'}</span>
          <span className="weekend-dates">
            {currentOption?.saturdayDisplay} • {currentOption?.sundayDisplay}
          </span>
        </div>
        <ChevronRight size={16} className={`chevron ${showPicker ? 'open' : ''}`} />
      </button>

      {showPicker && (
        <div className="date-picker-dropdown">
          <div className="picker-header">
            <h3>Select Weekend</h3>
          </div>
          
          <div className="weekend-options">
            {weekendOptions.map((option) => (
              <button
                key={option.offset}
                className={`weekend-option ${
                  option.saturday === weekendDates.saturday ? 'selected' : ''
                }`}
                onClick={() => handleWeekendSelect(option)}
              >
                <div className="option-label">{option.weekLabel}</div>
                <div className="option-dates">
                  <span className="day-date">
                    <strong>Sat</strong> {option.saturdayDisplay}
                  </span>
                  <span className="day-date">
                    <strong>Sun</strong> {option.sundayDisplay}
                  </span>
                </div>
              </button>
            ))}
          </div>
          
          <div className="picker-footer">
            <button 
              className="close-picker"
              onClick={() => setShowPicker(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
      
      {showPicker && (
        <div 
          className="picker-overlay"
          onClick={() => setShowPicker(false)}
        />
      )}
    </div>
  );
};

export default WeekendDatePicker;
