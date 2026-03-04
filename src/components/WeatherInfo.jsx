import React, { useEffect, useState } from "react";

function WeatherInfo({ weather }) {
  const [displayWeather, setDisplayWeather] = useState(weather);

  useEffect(() => {
    setDisplayWeather(weather);
  }, [weather]);

  return (
    <div className="weather">
      <img src={displayWeather.icon} className="weather-icon" alt="Weather" />
      <h1 className="temp">{displayWeather.temp}°C</h1>
      <h2 className="city">{displayWeather.city}</h2>

      <div className="details">
        <div className="col">
          <img src="/images/humidity.png" alt="" />
          <div>
            <p className="humidity">{displayWeather.humidity}%</p>
            <p>Humidity</p>
          </div>
        </div>

        <div className="col">
          <img src="/images/wind.png" alt="" />
          <div>
            <p className="wind">{displayWeather.wind} km/h</p>
            <p>Wind</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherInfo;