import React from "react";
import WeatherCard from "./components/WeatherCard";
import "./components/WeatherCard.css";

export default function App() {
  return (
    <div className="container">
      <div className="card">
        <WeatherCard />
      </div>
    </div>
  );
}