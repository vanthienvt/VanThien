
import React from 'react';
import { FilterType } from '../types';

interface FilterChipsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const FilterChips: React.FC<FilterChipsProps> = ({ activeFilter, onFilterChange }) => {
  const filters = Object.values(FilterType);

  return (
    <div className="flex gap-2 px-4 py-3 overflow-x-auto hide-scrollbar whitespace-nowrap">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-all duration-200 ${
            activeFilter === filter
              ? 'bg-primary text-white shadow-lg shadow-primary/30'
              : 'bg-card-dark border border-gray-800 text-gray-400 hover:text-white hover:border-gray-600'
          }`}
        >
          <p className="text-xs font-bold tracking-tight">{filter}</p>
        </button>
      ))}
    </div>
  );
};

export default FilterChips;
