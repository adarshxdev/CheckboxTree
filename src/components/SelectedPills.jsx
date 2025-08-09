import React from 'react';
import { FiX } from 'react-icons/fi';

export default function SelectedPills({ selectedOptions, onRemove }) {
    return (
        <>
            {selectedOptions.map(label => (
                <span className="pill" key={label}>
                    {label}
                    {onRemove && (
                        <button
                            className="pill-remove"
                            onClick={() => onRemove(label)}
                        >
                            <FiX />
                        </button>
                    )}
                </span>
            ))}
        </>
    );
}
