import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Forecast({ forecast }) {
  if (!forecast || forecast.length === 0) {
    return <p>No forecast data available.</p>;
  }

  // Format data for the chart
  const data = forecast.map((day) => ({
    date: day.dt_txt.split(" ")[0], // Only show the date (not time)
    temp: day.main.temp,
  }));

  return (
    <div className="mt-4">
      <h2>5-Day Forecast</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <Line type="monotone" dataKey="temp" stroke="#007bff" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Forecast;
