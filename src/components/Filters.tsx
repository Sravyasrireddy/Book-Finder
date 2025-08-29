import React from 'react'
import { SearchFilters } from '../types'
import './Filters.css'

interface FiltersProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  onReset: () => void
}

const Filters: React.FC<FiltersProps> = ({ filters, onFiltersChange, onReset }) => {
  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value
    })
  }

  return (
    <div className="filters">
      <div className="filters-content">
        <div className="filter-group">
          <label htmlFor="author-filter" className="filter-label">
            Author
          </label>
          <input
            id="author-filter"
            type="text"
            className="filter-input"
            value={filters.author}
            onChange={(e) => handleFilterChange('author', e.target.value)}
            placeholder="Filter by author..."
          />
        </div>

        <div className="filter-group">
          <label htmlFor="year-filter" className="filter-label">
            Year
          </label>
          <input
            id="year-filter"
            type="number"
            className="filter-input"
            value={filters.year}
            onChange={(e) => handleFilterChange('year', e.target.value)}
            placeholder="Filter by year..."
            min="1800"
            max={new Date().getFullYear()}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="language-filter" className="filter-label">
            Language
          </label>
          <input
            id="language-filter"
            type="text"
            className="filter-input"
            value={filters.language}
            onChange={(e) => handleFilterChange('language', e.target.value)}
            placeholder="Filter by language..."
          />
        </div>

        <button
          className="reset-button"
          onClick={onReset}
          title="Clear all filters"
        >
          🔄 Reset
        </button>
      </div>
    </div>
  )
}

export default Filters
