// src/components/WeatherCard.jsx
function WeatherCard({ weather }) {
    if (!weather) return null;
  
    const { name, main, weather: conditions } = weather;
  
    return (
      <div className="card shadow-sm mx-auto" style={{ maxWidth: "400px" }}>
        <div className="card-body text-center">
          <h3 className="card-title">{name}</h3>
          <img
            src={`https://openweathermap.org/img/wn/${conditions[0].icon}@2x.png`}
            alt={conditions[0].description}
          />
          <h2>{Math.round(main.temp)}°C</h2>
          <p className="text-capitalize">{conditions[0].description}</p>
        </div>
      </div>
    );
  }
  
  export default WeatherCard;
  