import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { activitiesData } from '../../data/activities';
import ActivityBrowser from '../activities/ActivityBrowser';
import WeekendSchedule from '../schedule/WeekendSchedule';
import ExportView from '../export/ExportView';

const MainContent = () => {
  const { currentView, setActivities } = useAppContext();

  // Initialize activities data
  useEffect(() => {
    setActivities(activitiesData);
  }, [setActivities]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'browse':
        return <ActivityBrowser />;
      case 'schedule':
        return <WeekendSchedule />;
      case 'export':
        return <ExportView />;
      default:
        return <ActivityBrowser />;
    }
  };

  return (
    <div className="app-container">
      <main className="main-content">
        {renderCurrentView()}
      </main>
    </div>
  );
};

export default MainContent;
