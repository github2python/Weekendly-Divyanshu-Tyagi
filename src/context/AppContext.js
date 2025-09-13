import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { format, startOfWeek, addDays } from 'date-fns';

// Initial state
const initialState = {
  activities: [],
  schedule: {
    saturday: [],
    sunday: []
  },
  theme: 'default', // default, lazy, adventurous, family
  currentView: 'browse', // browse, schedule, export
  selectedActivity: null,
  filters: {
    category: 'all',
    mood: 'all',
    duration: 'all'
  },
  weekendDates: {
    saturday: null,
    sunday: null
  },
  savedPlans: [],
  currentPlan: null
};

// Action types
const ActionTypes = {
  SET_ACTIVITIES: 'SET_ACTIVITIES',
  ADD_TO_SCHEDULE: 'ADD_TO_SCHEDULE',
  REMOVE_FROM_SCHEDULE: 'REMOVE_FROM_SCHEDULE',
  REORDER_SCHEDULE: 'REORDER_SCHEDULE',
  SET_THEME: 'SET_THEME',
  SET_VIEW: 'SET_VIEW',
  SET_SELECTED_ACTIVITY: 'SET_SELECTED_ACTIVITY',
  SET_FILTERS: 'SET_FILTERS',
  CLEAR_SCHEDULE: 'CLEAR_SCHEDULE',
  LOAD_SAVED_PLAN: 'LOAD_SAVED_PLAN',
  SAVE_CURRENT_PLAN: 'SAVE_CURRENT_PLAN',
  DELETE_SAVED_PLAN: 'DELETE_SAVED_PLAN',
  UPDATE_WEEKEND_DATES: 'UPDATE_WEEKEND_DATES',
  UPDATE_ACTIVITY_TIME: 'UPDATE_ACTIVITY_TIME',
  UPDATE_ACTIVITY_MOOD: 'UPDATE_ACTIVITY_MOOD'
};

// Reducer function
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_ACTIVITIES:
      return {
        ...state,
        activities: action.payload
      };

    case ActionTypes.ADD_TO_SCHEDULE:
      const { day, activity } = action.payload;
      const newActivity = {
        ...activity,
        id: `${activity.id}-${Date.now()}`,
        scheduledTime: activity.scheduledTime || '09:00',
        mood: activity.mood || 'happy'
      };
      
      return {
        ...state,
        schedule: {
          ...state.schedule,
          [day]: [...state.schedule[day], newActivity]
        }
      };

    case ActionTypes.REMOVE_FROM_SCHEDULE:
      return {
        ...state,
        schedule: {
          ...state.schedule,
          [action.payload.day]: state.schedule[action.payload.day].filter(
            item => item.id !== action.payload.activityId
          )
        }
      };

    case ActionTypes.REORDER_SCHEDULE:
      return {
        ...state,
        schedule: {
          ...state.schedule,
          [action.payload.day]: action.payload.activities
        }
      };

    case ActionTypes.SET_THEME:
      return {
        ...state,
        theme: action.payload
      };

    case ActionTypes.SET_VIEW:
      return {
        ...state,
        currentView: action.payload
      };

    case ActionTypes.SET_SELECTED_ACTIVITY:
      return {
        ...state,
        selectedActivity: action.payload
      };

    case ActionTypes.SET_FILTERS:
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload
        }
      };

    case ActionTypes.CLEAR_SCHEDULE:
      return {
        ...state,
        schedule: {
          saturday: [],
          sunday: []
        }
      };

    case ActionTypes.UPDATE_WEEKEND_DATES:
      return {
        ...state,
        weekendDates: action.payload
      };

    case ActionTypes.UPDATE_ACTIVITY_TIME:
      const { day: timeDay, activityId: timeActivityId, time } = action.payload;
      return {
        ...state,
        schedule: {
          ...state.schedule,
          [timeDay]: state.schedule[timeDay].map(activity =>
            activity.id === timeActivityId
              ? { ...activity, scheduledTime: time }
              : activity
          )
        }
      };

    case ActionTypes.UPDATE_ACTIVITY_MOOD:
      const { day: moodDay, activityId: moodActivityId, mood } = action.payload;
      return {
        ...state,
        schedule: {
          ...state.schedule,
          [moodDay]: state.schedule[moodDay].map(activity =>
            activity.id === moodActivityId
              ? { ...activity, mood: mood }
              : activity
          )
        }
      };

    case ActionTypes.SAVE_CURRENT_PLAN: {
      const { name } = action.payload;
      const newPlan = {
        id: Date.now().toString(),
        name,
        schedule: { ...state.schedule }, // Create a deep copy
        weekendDates: { ...state.weekendDates }, // Create a deep copy
        createdAt: new Date().toISOString()
      };
      
      // Check if we're updating an existing plan
      const existingPlanIndex = state.savedPlans.findIndex(p => p.id === state.currentPlan?.id);
      const updatedPlans = [...state.savedPlans];
      
      if (existingPlanIndex >= 0) {
        // Update existing plan
        updatedPlans[existingPlanIndex] = newPlan;
      } else {
        // Add new plan
        updatedPlans.push(newPlan);
      }
      
      return {
        ...state,
        savedPlans: updatedPlans,
        currentPlan: newPlan
      };
    }

    case ActionTypes.LOAD_SAVED_PLAN: {
      const plan = action.payload;
      if (!plan) return state;
      
      return {
        ...state,
        currentPlan: plan,
        schedule: {
          saturday: Array.isArray(plan.schedule?.saturday) ? [...plan.schedule.saturday] : [],
          sunday: Array.isArray(plan.schedule?.sunday) ? [...plan.schedule.sunday] : []
        },
        weekendDates: plan.weekendDates ? { ...plan.weekendDates } : { ...state.weekendDates }
      };
    }

    case ActionTypes.DELETE_SAVED_PLAN:
      return {
        ...state,
        savedPlans: state.savedPlans.filter(plan => plan.id !== action.payload),
        currentPlan: state.currentPlan?.id === action.payload ? null : state.currentPlan
      };

    default:
      return state;
  }
}

// Create context
const AppContext = createContext();

// Hook to use context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize weekend dates
  useEffect(() => {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = Sunday, 6 = Saturday
    
    let nextSaturday, nextSunday;
    
    if (currentDay === 6) {
      // Today is Saturday
      nextSaturday = today;
      nextSunday = addDays(today, 1);
    } else if (currentDay === 0) {
      // Today is Sunday
      nextSaturday = addDays(today, 6); // Next Saturday
      nextSunday = today;
    } else {
      // Weekday - get upcoming weekend
      const daysToSaturday = 6 - currentDay;
      nextSaturday = addDays(today, daysToSaturday);
      nextSunday = addDays(nextSaturday, 1);
    }

    dispatch({
      type: ActionTypes.UPDATE_WEEKEND_DATES,
      payload: {
        saturday: format(nextSaturday, 'yyyy-MM-dd'),
        sunday: format(nextSunday, 'yyyy-MM-dd')
      }
    });
  }, []);

  // Load saved data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('weekendly-data');
    if (savedData) {
      try {
        const { savedPlans, theme, schedule, weekendDates, currentPlan } = JSON.parse(savedData);
        
        // First load saved plans if they exist
        if (savedPlans) {
          dispatch({ type: ActionTypes.SET_ACTIVITIES, payload: [] });
        }
        
        // Then load current plan or schedule
        if (currentPlan) {
          // If we have a current plan, load its data
          dispatch({ 
            type: ActionTypes.LOAD_SAVED_PLAN, 
            payload: currentPlan 
          });
        } else if (schedule) {
          // Otherwise load the schedule directly
          dispatch({ 
            type: ActionTypes.REORDER_SCHEDULE, 
            payload: { day: 'saturday', activities: schedule.saturday || [] } 
          });
          dispatch({ 
            type: ActionTypes.REORDER_SCHEDULE, 
            payload: { day: 'sunday', activities: schedule.sunday || [] } 
          });
        }
        
        // Load weekend dates if available
        if (weekendDates) {
          dispatch({ 
            type: ActionTypes.UPDATE_WEEKEND_DATES, 
            payload: weekendDates 
          });
        }
        
        // Set theme if available
        if (theme) {
          dispatch({ 
            type: ActionTypes.SET_THEME, 
            payload: theme 
          });
        }
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever relevant state changes
  useEffect(() => {
    // Skip saving during initial load to prevent infinite loops
    if (state.activities.length === 0 && state.savedPlans.length === 0) {
      return;
    }
    
    const dataToSave = {
      savedPlans: state.savedPlans,
      theme: state.theme,
      schedule: state.schedule,
      weekendDates: state.weekendDates,
      currentPlan: state.currentPlan
    };
    
    localStorage.setItem('weekendly-data', JSON.stringify(dataToSave));
  }, [state.savedPlans, state.theme, state.schedule, state.weekendDates, state.currentPlan?.id, state.currentPlan?.name]);

  // Action creators
  const actions = {
    setActivities: (activities) => dispatch({ type: ActionTypes.SET_ACTIVITIES, payload: activities }),
    addToSchedule: (day, activity) => dispatch({ type: ActionTypes.ADD_TO_SCHEDULE, payload: { day, activity } }),
    removeFromSchedule: (day, activityId) => dispatch({ type: ActionTypes.REMOVE_FROM_SCHEDULE, payload: { day, activityId } }),
    reorderSchedule: (day, activities) => dispatch({ type: ActionTypes.REORDER_SCHEDULE, payload: { day, activities } }),
    setTheme: (theme) => dispatch({ type: ActionTypes.SET_THEME, payload: theme }),
    setView: (view) => dispatch({ type: ActionTypes.SET_VIEW, payload: view }),
    setSelectedActivity: (activity) => dispatch({ type: ActionTypes.SET_SELECTED_ACTIVITY, payload: activity }),
    setFilters: (filters) => dispatch({ type: ActionTypes.SET_FILTERS, payload: filters }),
    clearSchedule: () => dispatch({ type: ActionTypes.CLEAR_SCHEDULE }),
    updateActivityTime: (day, activityId, time) => dispatch({ type: ActionTypes.UPDATE_ACTIVITY_TIME, payload: { day, activityId, time } }),
    updateActivityMood: (day, activityId, mood) => dispatch({ type: ActionTypes.UPDATE_ACTIVITY_MOOD, payload: { day, activityId, mood } }),
    savePlan: (name) => dispatch({ type: ActionTypes.SAVE_CURRENT_PLAN, payload: { name } }),
    loadPlan: (plan) => dispatch({ type: ActionTypes.LOAD_SAVED_PLAN, payload: plan }),
    deletePlan: (planId) => dispatch({ type: ActionTypes.DELETE_SAVED_PLAN, payload: planId }),
    updateWeekendDates: (saturday, sunday) => dispatch({ type: ActionTypes.UPDATE_WEEKEND_DATES, payload: { saturday, sunday } })
  };

  const value = {
    ...state,
    ...actions
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
