import React, { useState } from "react";

const API_KEY = "d7bec37a25824b6e93154512262502";

function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchDelhiWeather = async () => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=Delhi`
      );

      const data = await response.json();

      if (data.error) {
        setError("Unable to fetch Delhi weather");
      } else {
        setWeather(data);
      }
    } catch {
      setError("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-card-box">
        <h1>Weather Dashboard 🌥️</h1>

        <button className="btn" onClick={fetchDelhiWeather}>
          Get Delhi Weather
        </button>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>{weather.location.name}</h2>
            <p><strong>Condition:</strong> {weather.current.condition.text}</p>
            <p><strong>Temperature:</strong> {weather.current.temp_c}°C</p>
            <p><strong>Humidity:</strong> {weather.current.humidity}%</p>
            <p><strong>Pressure:</strong> {weather.current.pressure_mb} hPa</p>
            <p><strong>Wind Speed:</strong> {weather.current.wind_kph} km/h</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherCard;