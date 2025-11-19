import React, { useState, useEffect } from 'react';

const PreferencesForm = ({ onSavePreferences }) => {
    const [location, setLocation] = useState('');
    const [unit, setUnit] = useState('metric');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSavePreferences({ location, unit });
    };

    return (
        <form onSubmit={handleSubmit} className="preferences-form">
            <div>
                <label htmlFor="location">Location:</label>
                <input
                    type="text"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="unit">Unit:</label>
                <select
                    id="unit"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                >
                    <option value="metric">Celsius</option>
                    <option value="imperial">Fahrenheit</option>
                </select>
            </div>
            <button type="submit">Save Preferences</button>
        </form>
    );
};

export default PreferencesForm;