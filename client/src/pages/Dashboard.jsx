import React, { useEffect, useState } from 'react';
import WeatherSearch from '../components/WeatherSearch';
import WeatherCard from '../components/WeatherCard';
import ForecastChart from '../components/ForecastChart';
import PreferencesForm from '../components/PreferencesForm';
import { fetchWeatherData } from '../services/weatherApi';

const Dashboard = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState('New York'); // Default city
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getWeatherData = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchWeatherData(city);
                setWeatherData(data);
            } catch (err) {
                setError('Failed to fetch weather data');
            } finally {
                setLoading(false);
            }
        };

        getWeatherData();
    }, [city]);

    const handleCityChange = (newCity) => {
        setCity(newCity);
    };

    return (
        <div className="dashboard">
            <h1>Weather Dashboard</h1>
            <WeatherSearch onCityChange={handleCityChange} />
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {weatherData && (
                <>
                    <WeatherCard data={weatherData} />
                    <ForecastChart data={weatherData.forecast} />
                    <PreferencesForm />
                </>
            )}
        </div>
    );
};

export default Dashboard;