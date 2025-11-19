import React from 'react';
import { Line } from 'react-chartjs-2';

const ForecastChart = ({ forecastData }) => {
    const data = {
        labels: forecastData.map(item => item.date),
        datasets: [
            {
                label: 'Temperature (°C)',
                data: forecastData.map(item => item.temperature),
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                fill: true,
            },
            {
                label: 'Humidity (%)',
                data: forecastData.map(item => item.humidity),
                borderColor: 'rgba(153, 102, 255, 1)',
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                fill: true,
            },
        ],
    };

    const options = {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return (
        <div>
            <h2>Weather Forecast</h2>
            <Line data={data} options={options} />
        </div>
    );
};

export default ForecastChart;