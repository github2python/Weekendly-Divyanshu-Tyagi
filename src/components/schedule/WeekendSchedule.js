import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useAppContext } from '../../context/AppContext';
import { format, parseISO } from 'date-fns';
import { Calendar, Clock, Trash2, Edit3, Save, Plus } from 'lucide-react';
import ScheduleItem from './ScheduleItem';
import TimeSlotPicker from './TimeSlotPicker';
import MoodSelector from './MoodSelector';
import WeekendDatePicker from './WeekendDatePicker';
import toast from 'react-hot-toast';
import './WeekendSchedule.css';

const WeekendSchedule = () => {
  const {
    schedule,
    weekendDates,
    reorderSchedule,
    removeFromSchedule,
    updateActivityTime,
    updateActivityMood,
    clearSchedule,
    savePlan,
    currentPlan,
    setView
  } = useAppContext();

  const [editingActivity, setEditingActivity] = useState(null);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [planName, setPlanName] = useState('');

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      return format(parseISO(dateString), 'EEEE, MMMM do');
    } catch {
      return dateString;
    }
  };

  const getTotalDuration = (daySchedule) => {
    return daySchedule.reduce((total, activity) => total + (activity.duration || 0), 0);
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) return `${minutes}m`;
    if (remainingMinutes === 0) return `${hours}h`;
    return `${hours}h ${remainingMinutes}m`;
  };

  const onDragEnd = (result) => {
    const { destination, source } = result;
    
    // If dropped outside a droppable area or in the same position
    if (!destination || 
        (destination.droppableId === source.droppableId && 
         destination.index === source.index)) {
      return;
    }
    
    const sourceDay = source.droppableId;
    const destDay = destination.droppableId;
    
    // Only allow reordering within the same day
    if (sourceDay !== destDay) {
      return; // Prevent cross-day dragging
    }
    
    // Same day reordering only
    const items = Array.from(schedule[sourceDay]);
    const [removed] = items.splice(source.index, 1);
    items.splice(destination.index, 0, removed);
    
    reorderSchedule(sourceDay, items);
    toast.success('Activities reordered!', { icon: '🔄' });
  };

  const handleRemoveActivity = (day, activityId) => {
    removeFromSchedule(day, activityId);
    toast.success('Activity removed from schedule', { icon: '🗑️' });
  };

  const handleTimeUpdate = (day, activityId, time) => {
    updateActivityTime(day, activityId, time);
    setEditingActivity(null);
    toast.success('Time updated!', { icon: '⏰' });
  };

  const handleMoodUpdate = (day, activityId, mood) => {
    updateActivityMood(day, activityId, mood);
    toast.success('Mood updated!', { icon: '😊' });
  };

  const handleSavePlan = () => {
    if (!planName.trim()) {
      toast.error('Please enter a plan name');
      return;
    }
    
    savePlan(planName.trim());
    setShowSaveDialog(false);
    setPlanName('');
    toast.success('Weekend plan saved!', { icon: '💾' });
  };

  const handleClearSchedule = () => {
    if (window.confirm('Are you sure you want to clear your entire schedule?')) {
      clearSchedule();
      toast.success('Schedule cleared', { icon: '🗑️' });
    }
  };

  const getTotalActivities = () => {
    return schedule.saturday.length + schedule.sunday.length;
  };

  const isScheduleEmpty = getTotalActivities() === 0;

  return (
    <div className="weekend-schedule">
      {/* Header */}
      <div className="schedule-header">
        <div className="header-left">
          <h2>Weekend Schedule</h2>
          <p>Plan your perfect weekend activities</p>
        </div>
        <div className="header-center">
          <WeekendDatePicker />
        </div>
        
        <div className="schedule-actions">
          <div className="schedule-stats">
            <span className="stat">{getTotalActivities()} activities</span>
            <span className="stat">
              {formatDuration(getTotalDuration(schedule.saturday) + getTotalDuration(schedule.sunday))} total
            </span>
          </div>
          
          <div className="action-buttons">
            {!isScheduleEmpty && (
              <>
                <button
                  onClick={() => setShowSaveDialog(true)}
                  className="save-btn"
                  aria-label="Save current plan"
                >
                  <Save size={16} />
                  Save Plan
                </button>
                <button
                  onClick={handleClearSchedule}
                  className="clear-btn"
                  aria-label="Clear entire schedule"
                >
                  <Trash2 size={16} />
                  Clear All
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {isScheduleEmpty ? (
        <div className="empty-schedule">
          <div className="empty-icon">📅</div>
          <h3>Your schedule is empty</h3>
          <p>Start by browsing activities and adding them to your weekend plan</p>
          <button
            onClick={() => setView('browse')}
            className="browse-activities-btn"
          >
            <Plus size={16} />
            Browse Activities
          </button>
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="schedule-grid">
            {/* Saturday */}
            <div className="day-column">
              <div className="day-header saturday">
                <div className="day-info">
                  <h3>Saturday</h3>
                  <p>{formatDate(weekendDates.saturday)}</p>
                </div>
                <div className="day-stats">
                  <span className="activity-count">
                    {schedule.saturday.length} activities
                  </span>
                  <span className="total-time">
                    {formatDuration(getTotalDuration(schedule.saturday))}
                  </span>
                </div>
              </div>
              
              <Droppable droppableId="saturday">
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`day-schedule ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
                  >
                    {schedule.saturday.length === 0 ? (
                      <div className="empty-day">
                        <p>Drop activities here for Saturday</p>
                      </div>
                    ) : (
                      schedule.saturday.map((activity, index) => (
                        <Draggable
                          key={`saturday-${index}`}
                          draggableId={`saturday-${index}`}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`draggable-item ${snapshot.isDragging ? 'dragging' : ''}`}
                            >
                              <ScheduleItem
                                activity={activity}
                                day="saturday"
                                isEditing={editingActivity === activity.id}
                                onEdit={() => setEditingActivity(activity.id)}
                                onSave={(time) => handleTimeUpdate('saturday', activity.id, time)}
                                onRemove={() => handleRemoveActivity('saturday', activity.id)}
                                onMoodChange={(mood) => handleMoodUpdate('saturday', activity.id, mood)}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>

            {/* Sunday */}
            <div className="day-column">
              <div className="day-header sunday">
                <div className="day-info">
                  <h3>Sunday</h3>
                  <p>{formatDate(weekendDates.sunday)}</p>
                </div>
                <div className="day-stats">
                  <span className="activity-count">
                    {schedule.sunday.length} activities
                  </span>
                  <span className="total-time">
                    {formatDuration(getTotalDuration(schedule.sunday))}
                  </span>
                </div>
              </div>
              
              <Droppable droppableId="sunday">
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`day-schedule ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
                  >
                    {schedule.sunday.length === 0 ? (
                      <div className="empty-day">
                        <p>Drop activities here for Sunday</p>
                      </div>
                    ) : (
                      schedule.sunday.map((activity, index) => (
                        <Draggable
                          key={`sunday-${index}`}
                          draggableId={`sunday-${index}`}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`draggable-item ${snapshot.isDragging ? 'dragging' : ''}`}
                            >
                              <ScheduleItem
                                activity={activity}
                                day="sunday"
                                isEditing={editingActivity === activity.id}
                                onEdit={() => setEditingActivity(activity.id)}
                                onSave={(time) => handleTimeUpdate('sunday', activity.id, time)}
                                onRemove={() => handleRemoveActivity('sunday', activity.id)}
                                onMoodChange={(mood) => handleMoodUpdate('sunday', activity.id, mood)}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </div>
        </DragDropContext>
      )}

      {/* Save Plan Dialog */}
      {showSaveDialog && (
        <div className="save-plan-dialog-overlay">
          <div className="save-plan-dialog-content">
            <h2>Save Your Weekend Plan</h2>
            <p>Give your amazing weekend plan a name:</p>
            <input
              type="text"
              placeholder="e.g., 'Relaxing Getaway', 'Adventure Weekend'"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
            />
            <div className="dialog-actions">
              <button onClick={() => setShowSaveDialog(false)} className="cancel-btn">Cancel</button>
              <button onClick={handleSavePlan} className="save-btn">Save Plan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeekendSchedule;
