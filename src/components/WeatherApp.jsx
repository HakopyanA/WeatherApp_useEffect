import { useState, useEffect } from "react";
import "./WeatherApp.css";

import SearchBar from "../components/SearchBar";
import WeatherInfo from "../components/WeatherInfo";

import { fetchWeather, getWeatherIcon } from "../services/weatherApi";

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentCity, setCurrentCity] = useState("");

  const search = async (cityToSearch) => {
    const city = String(cityToSearch ?? "").trim();

    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await fetchWeather(city);

      setWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
        icon: getWeatherIcon(data.weather[0].main),
      });

      setCurrentCity(data.name);
    } catch (err) {
      setError(
        err.message?.includes("not found")
          ? "City not found"
          : "Network error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <SearchBar
        city={currentCity}
        setCity={setCurrentCity}
        search={search}
        loading={loading}
      />

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Loading...</p>}

      {weather && <WeatherInfo weather={weather} />}
    </div>
  );
}

export default WeatherApp;