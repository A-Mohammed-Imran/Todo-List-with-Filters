/**
 * FilterButtons Component
 * Renders buttons to filter todos by All, Active, or Completed
 * Props:
 * - currentFilter: string representing the active filter
 * - onFilterChange: function to change the filter
 */
function FilterButtons({ currentFilter, onFilterChange }) {
  // Array of available filters
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div className="filter-buttons">
      {/* Map through filters and create a button for each */}
      {filters.map((filter) => (
        <button
          key={filter}
          className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
