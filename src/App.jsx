import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getCurrentWeather } from "./utils/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    try {
      setError(null);
      const data = await getCurrentWeather(city);
      setWeather(data);
    } catch (err) {
      setError("City not found. Try again.");
      setWeather(null);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🌦️ Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      {error && <p className="text-danger text-center">{error}</p>}
      <WeatherCard weather={weather} />
    </div>
  );
}

export default App;



