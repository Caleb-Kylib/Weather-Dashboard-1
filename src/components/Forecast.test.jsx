import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Forecast from "./Forecast.jsx";

describe("Forecast", () => {
  test("shows empty state when no data", () => {
    render(<Forecast forecast={[]} />);
    expect(screen.getByText(/no forecast data available/i)).toBeInTheDocument();
  });

  test("renders heading and chart when data provided", () => {
    const sample = [
      { dt_txt: "2025-09-23 12:00:00", main: { temp: 24 } },
      { dt_txt: "2025-09-24 12:00:00", main: { temp: 26 } },
      { dt_txt: "2025-09-25 12:00:00", main: { temp: 25 } },
    ];

    const { container } = render(<Forecast forecast={sample} />);

    expect(screen.getByText(/5-Day Forecast/i)).toBeInTheDocument();
    // Recharts renders an SVG chart; ensure it exists
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
