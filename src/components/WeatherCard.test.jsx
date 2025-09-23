import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import WeatherCard from "./WeatherCard.jsx";

describe("WeatherCard", () => {
  const sample = {
    name: "Nairobi",
    main: { temp: 21.6 },
    weather: [{ icon: "10d", description: "light rain" }],
  };

  test("renders nothing when no weather is provided", () => {
    const { container } = render(<WeatherCard weather={null} />);
    expect(container.firstChild).toBeNull();
  });

  test("renders city, rounded temp, description and icon", () => {
    render(<WeatherCard weather={sample} />);

    expect(screen.getByText("Nairobi")).toBeInTheDocument();
    expect(screen.getByText("22°C")).toBeInTheDocument();
    expect(screen.getByText("light rain")).toBeInTheDocument();

    const img = screen.getByRole("img", { name: /light rain/i });
    expect(img).toHaveAttribute(
      "src",
      "https://openweathermap.org/img/wn/10d@2x.png"
    );
  });
});
