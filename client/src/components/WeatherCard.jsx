import React from 'react';

const WeatherCard = ({ weatherData }) => {
    if (!weatherData) {
        return <div className="weather-card">No weather data available.</div>;
    }

    const { temperature, humidity, location } = weatherData;

    return (
        <div className="weather-card">
            <h2>Weather in {location}</h2>
            <p>Temperature: {temperature}°C</p>
            <p>Humidity: {humidity}%</p>
        </div>
    );
};

export default WeatherCard;