import React from 'react';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ onSearchChange }) {
    return (
        <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
                type="text"
                placeholder="Search options..."
                onChange={e => onSearchChange(e.target.value)}
            />
        </div>
    );
}
