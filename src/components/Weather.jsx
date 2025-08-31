import React from 'react';

function Weather({data}) {
    if (!data) return <div className="weather">No data yet... </div>;
    const icon = data.weather[0].icon;

    return (
        <div className="column weather">
            <h2> Weather in {data.city?.name}</h2>
            <p>🗓 Date/Time: {data.dt_txt}</p>
            <img
              src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={data.weather[0].description}
              />
            <p>🌡 Temperature: {data.main.temp} °C</p>
            <p>💧 Humidity: {data.main.humidity}%</p>
            <p>📈 Pressure: {data.main.pressure} hPa</p>
            <p>💨 Wind speed: {data.wind.speed} m/s</p>
            <p>👀 Visibility: {data.visibility ?? "N/A"} m</p>
            <p>☁ Condition: {data.weather[0].description}</p>
            <p>🌧 Precipitation probability: {(data.pop ?? 0) *100}%</p>
        </div>
    );
}

export default Weather;