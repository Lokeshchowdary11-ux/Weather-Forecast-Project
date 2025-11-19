import React, { useState } from 'react';

const WeatherSearch = ({ onSearch }) => {
    const [city, setCity] = useState('');

    const handleInputChange = (event) => {
        setCity(event.target.value);
    };

    const handleSearch = (event) => {
        event.preventDefault();
        if (city) {
            onSearch(city);
            setCity('');
        }
    };

    return (
        <div className="weather-search">
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={city}
                    onChange={handleInputChange}
                    placeholder="Enter city name"
                    required
                />
                <button type="submit">Search</button>
            </form>
        </div>
    );
};

export default WeatherSearch;