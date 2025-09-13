import React, { useState } from 'react';
import { Clock, Check, X } from 'lucide-react';
import './TimeSlotPicker.css';

const TimeSlotPicker = ({ selectedTime, onTimeChange, onSave, availableSlots }) => {
  const [isOpen, setIsOpen] = useState(true);

  const defaultSlots = [
    '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
    '19:00', '20:00', '21:00', '22:00'
  ];

  const timeSlots = availableSlots || defaultSlots;

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour24 = parseInt(hours);
    const period = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
    return `${hour12}:${minutes} ${period}`;
  };

  const handleSave = () => {
    onSave();
    setIsOpen(false);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <div className="time-display">
        <Clock size={14} />
        <span>{formatTime(selectedTime)}</span>
      </div>
    );
  }

  return (
    <div className="time-slot-picker">
      <div className="picker-header">
        <Clock size={14} />
        <span>Select Time</span>
      </div>
      
      <div className="time-slots-grid">
        {timeSlots.map(time => (
          <button
            key={time}
            onClick={() => onTimeChange(time)}
            className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
            aria-label={`Select ${formatTime(time)}`}
          >
            {formatTime(time)}
          </button>
        ))}
      </div>
      
      <div className="picker-actions">
        <button
          onClick={handleCancel}
          className="cancel-btn"
          aria-label="Cancel time selection"
        >
          <X size={14} />
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="save-btn"
          aria-label="Save selected time"
        >
          <Check size={14} />
          Save
        </button>
      </div>
    </div>
  );
};

export default TimeSlotPicker;
