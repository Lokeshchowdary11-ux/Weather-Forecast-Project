function formatTemperature(temp) {
    return `${Math.round(temp)}°C`;
}

function formatHumidity(humidity) {
    return `${humidity}%`;
}

function formatLocation(city, country) {
    return `${city}, ${country}`;
}

export { formatTemperature, formatHumidity, formatLocation };