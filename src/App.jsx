import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastChart from "./components/Forecast";
import { getCurrentWeather, getForecast } from "./utils/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    try {
      setError(null);
      const current = await getCurrentWeather(city);
      const forecastData = await getForecast(city);

      // OpenWeatherMap 5-day forecast gives data every 3 hours (40 entries)
      // We'll filter to one forecast per day at 12:00
      const daily = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setWeather(current);
      setForecast(daily);
    } catch (err) {
      setError("City not found. Try again.");
      setWeather(null);
      setForecast([]);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🌦️ Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      {error && <p className="text-danger text-center">{error}</p>}
      <WeatherCard weather={weather} />
      <ForecastChart forecast={forecast} />
    </div>
  );
}

export default App;


