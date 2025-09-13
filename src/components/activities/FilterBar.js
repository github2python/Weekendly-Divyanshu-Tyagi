import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { categories, moods, durations } from '../../data/activities';
import { Filter } from 'lucide-react';
import './FilterBar.css';

const FilterBar = () => {
  const { filters, setFilters } = useAppContext();

  const handleFilterChange = (filterType, value) => {
    setFilters({ [filterType]: value });
  };

  return (
    <div className="filter-bar">
      <div className="filter-header">
        <Filter className="filter-icon" />
        <h3>Filters</h3>
      </div>

      {/* Category Filter */}
      <div className="filter-section">
        <label className="filter-label">Category</label>
        <div className="filter-options">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => handleFilterChange('category', category.id)}
              className={`filter-option ${filters.category === category.id ? 'active' : ''}`}
              style={{
                '--filter-color': category.color,
                borderColor: filters.category === category.id ? category.color : 'transparent'
              }}
              aria-label={`Filter by ${category.name}`}
            >
              <span className="filter-icon">{category.icon}</span>
              <span className="filter-name">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mood Filter */}
      <div className="filter-section">
        <label className="filter-label">Mood</label>
        <div className="filter-options mood-options">
          {moods.map(mood => (
            <button
              key={mood.id}
              onClick={() => handleFilterChange('mood', mood.id)}
              className={`filter-option mood-option ${filters.mood === mood.id ? 'active' : ''}`}
              style={{
                '--filter-color': mood.color,
                backgroundColor: filters.mood === mood.id ? mood.color : 'transparent',
                color: filters.mood === mood.id ? 'white' : mood.color
              }}
              aria-label={`Filter by ${mood.name} mood`}
            >
              <span className="mood-emoji">{mood.icon}</span>
              <span className="mood-name">{mood.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Duration Filter */}
      <div className="filter-section">
        <label className="filter-label">Duration</label>
        <div className="filter-options duration-options">
          {durations.map(duration => (
            <button
              key={duration.id}
              onClick={() => handleFilterChange('duration', duration.id)}
              className={`filter-option duration-option ${filters.duration === duration.id ? 'active' : ''}`}
              aria-label={`Filter by ${duration.name}`}
            >
              <span className="duration-name">{duration.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Filters Summary */}
      {(filters.category !== 'all' || filters.mood !== 'all' || filters.duration !== 'all') && (
        <div className="active-filters">
          <h4>Active Filters:</h4>
          <div className="active-filter-list">
            {filters.category !== 'all' && (
              <span className="active-filter">
                {categories.find(c => c.id === filters.category)?.name}
                <button
                  onClick={() => handleFilterChange('category', 'all')}
                  className="remove-filter"
                  aria-label="Remove category filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.mood !== 'all' && (
              <span className="active-filter">
                {moods.find(m => m.id === filters.mood)?.name}
                <button
                  onClick={() => handleFilterChange('mood', 'all')}
                  className="remove-filter"
                  aria-label="Remove mood filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.duration !== 'all' && (
              <span className="active-filter">
                {durations.find(d => d.id === filters.duration)?.name}
                <button
                  onClick={() => handleFilterChange('duration', 'all')}
                  className="remove-filter"
                  aria-label="Remove duration filter"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
