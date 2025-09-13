import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { themes } from '../../data/activities';
import { Calendar, Settings, Sparkles } from 'lucide-react';
import './Header.css';

const Header = () => {
  const { theme, setTheme, currentView, setView, weekendDates } = useAppContext();

  const currentTheme = themes.find(t => t.id === theme) || themes[0];

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo and Title */}
          <div className="header-brand">
            <div className="logo">
              <Sparkles className="logo-icon" />
              <span className="logo-text">Weekendly</span>
            </div>
            <p className="tagline">Plan your perfect weekend</p>
          </div>

          {/* Weekend Dates Display */}
          <div className="weekend-dates">
            <Calendar className="calendar-icon" />
            <div className="dates-text">
              <span className="weekend-label">This Weekend</span>
              <div className="dates">
                <span className="date">
                  {formatDate(weekendDates.saturday)}
                </span>
                <span className="separator">•</span>
                <span className="date">
                  {formatDate(weekendDates.sunday)}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="header-nav">
            <button
              className={`nav-button ${currentView === 'browse' ? 'active' : ''}`}
              onClick={() => setView('browse')}
              aria-label="Browse Activities"
            >
              <span>Browse</span>
            </button>
            <button
              className={`nav-button ${currentView === 'schedule' ? 'active' : ''}`}
              onClick={() => setView('schedule')}
              aria-label="View Schedule"
            >
              <span>Schedule</span>
            </button>
            <button
              className={`nav-button ${currentView === 'export' ? 'active' : ''}`}
              onClick={() => setView('export')}
              aria-label="Export Plan"
            >
              <span>Share</span>
            </button>
          </nav>

          {/* Theme Selector */}
          <div className="theme-selector">
            <Settings className="theme-icon" />
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="theme-dropdown"
              aria-label="Select Weekend Theme"
            >
              {themes.map(t => (
                <option key={t.id} value={t.id}>
                  {t.icon} {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Theme Description */}
        <div className="theme-description">
          <span className="theme-badge" style={{backgroundColor: currentTheme.primaryColor}}>
            {currentTheme.icon} {currentTheme.name}
          </span>
          <span className="theme-desc">{currentTheme.description}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
