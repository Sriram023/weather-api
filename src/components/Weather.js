import React, { useState } from "react";
import axios from "axios";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiFog,
  WiStrongWind,
  WiHumidity
} from "react-icons/wi";
import "../App.css";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "006574bbf2afc855b2969f402f728573";

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
      setError("");
    } catch {
      setError("City not found ❌");
      setWeather(null);
    }
  };

  // 🔥 ADD THIS FUNCTION (only new logic)
  const getBackground = () => {
    if (!weather) return "linear-gradient(135deg, #1e90ff, #00c6ff)";

    const condition = weather.weather[0].main;

    switch (condition) {
      case "Clear":
        return "linear-gradient(135deg, #f7971e, #ffd200)";
      case "Clouds":
        return "linear-gradient(135deg, #757f9a, #d7dde8)";
      case "Rain":
        return "linear-gradient(135deg, #2c3e50, #4ca1af)";
      case "Haze":
        return "linear-gradient(135deg, #bdc3c7, #2c3e50)";
      default:
        return "linear-gradient(135deg, #1e90ff, #00c6ff)";
    }
  };

  const getIcon = () => {
    if (!weather) return null;

    const condition = weather.weather[0].main;

    switch (condition) {
      case "Clear":
        return <WiDaySunny size={80} />;
      case "Clouds":
        return <WiCloud size={80} />;
      case "Rain":
        return <WiRain size={80} />;
      case "Haze":
        return <WiFog size={80} />;
      default:
        return <WiCloud size={80} />;
    }
  };

  return (
    // 🔥 ONLY CHANGE HERE → add style
    <div
      className="app"
      style={{
        background: getBackground(),
        minHeight: "100vh",
        transition: "background 0.6s ease"
      }}
    >
      <h1>🌍 Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.name}</h2>

          <div className="icon">{getIcon()}</div>

          <h1>{weather.main.temp}°C</h1>
          <p>{weather.weather[0].main}</p>

          <div className="details">
            <p><WiHumidity size={25}/> {weather.main.humidity}%</p>
            <p><WiStrongWind size={25}/> {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;