import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { categories, moods, durations } from '../../data/activities';
import ActivityCard from './ActivityCard';
import FilterBar from './FilterBar';
import { Search, Grid, List } from 'lucide-react';
import './ActivityBrowser.css';

const ActivityBrowser = () => {
  const { activities, filters, setFilters } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [sortBy, setSortBy] = useState('name'); // name, duration, category

  // Filter and search activities
  const filteredActivities = useMemo(() => {
    let filtered = activities.filter(activity => {
      const matchesSearch = searchQuery === '' || 
        activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = filters.category === 'all' || 
        activity.category === filters.category;

      const matchesMood = filters.mood === 'all' || 
        activity.mood.includes(filters.mood);

      const matchesDuration = filters.duration === 'all' || 
        (() => {
          const durationFilter = durations.find(d => d.id === filters.duration);
          if (!durationFilter) return true;
          return activity.duration >= durationFilter.min && activity.duration <= durationFilter.max;
        })();

      return matchesSearch && matchesCategory && matchesMood && matchesDuration;
    });

    // Sort activities
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title);
        case 'duration':
          return a.duration - b.duration;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return filtered;
  }, [activities, searchQuery, filters, sortBy]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setFilters({
      category: 'all',
      mood: 'all',
      duration: 'all'
    });
  };

  return (
    <div className="activity-browser">
      {/* Sidebar with filters */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Browse Activities</h2>
          <p>Find the perfect activities for your weekend</p>
        </div>

        {/* Search */}
        <div className="search-section">
          <div className="search-input-wrapper">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search activities..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
              aria-label="Search activities"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar />

        {/* Quick Stats */}
        <div className="quick-stats">
          <div className="stat">
            <span className="stat-number">{filteredActivities.length}</span>
            <span className="stat-label">Activities</span>
          </div>
          <div className="stat">
            <span className="stat-number">{categories.length - 1}</span>
            <span className="stat-label">Categories</span>
          </div>
        </div>

        {/* Clear Filters */}
        {(searchQuery || filters.category !== 'all' || filters.mood !== 'all' || filters.duration !== 'all') && (
          <button onClick={clearFilters} className="clear-filters-btn">
            Clear All Filters
          </button>
        )}
      </aside>

      {/* Main content area */}
      <div className="content">
        {/* Toolbar */}
        <div className="content-toolbar">
          <div className="toolbar-left">
            <h3>
              {searchQuery ? `Search results for "${searchQuery}"` : 
               filters.category !== 'all' ? 
                 `${categories.find(c => c.id === filters.category)?.name} Activities` : 
                 'All Activities'}
            </h3>
            <span className="results-count">
              {filteredActivities.length} activities found
            </span>
          </div>

          <div className="toolbar-right">
            {/* Sort Options */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
              aria-label="Sort activities"
            >
              <option value="name">Sort by Name</option>
              <option value="duration">Sort by Duration</option>
              <option value="category">Sort by Category</option>
            </select>

            {/* View Mode Toggle */}
            <div className="view-mode-toggle">
              <button
                onClick={() => setViewMode('grid')}
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                aria-label="Grid view"
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                aria-label="List view"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Activities Grid/List */}
        <div className={`activities-container ${viewMode}`}>
          {filteredActivities.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No activities found</h3>
              <p>Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear Filters
              </button>
            </div>
          ) : (
            filteredActivities.map(activity => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                viewMode={viewMode}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityBrowser;
