import { getCurrentWeather, getForecast } from "./weatherApi";

// Mock fetch globally
global.fetch = jest.fn();

describe("Weather API utils", () => {
  afterEach(() => {
    fetch.mockClear();
  });

  test("getCurrentWeather returns data on success and uses metric units", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        name: "Nairobi",
        main: { temp: 25 },
        weather: [{ icon: "01d", description: "clear sky" }],
      }),
    });

    const data = await getCurrentWeather("Nairobi");

    expect(data.name).toBe("Nairobi");
    expect(data.main.temp).toBe(25);

    // Verify URL
    expect(fetch).toHaveBeenCalledTimes(1);
    const url = fetch.mock.calls[0][0];
    expect(url).toContain("/weather?");
    expect(url).toContain("q=Nairobi");
    expect(url).toContain("units=metric");
  });

  test("getCurrentWeather throws specific error on 404", async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 404 });
    await expect(getCurrentWeather("UnknownCity")).rejects.toThrow(
      "Error fetching current weather: 404"
    );
  });

  test("getForecast returns data on success and uses metric units", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        city: { name: "Nairobi" },
        list: [
          { dt: 1, main: { temp: 24 }, weather: [{ icon: "10d", description: "rain" }] },
          { dt: 2, main: { temp: 26 }, weather: [{ icon: "01d", description: "clear" }] },
        ],
      }),
    });

    const data = await getForecast("Nairobi");

    expect(data.city.name).toBe("Nairobi");
    expect(Array.isArray(data.list)).toBe(true);

    // Verify URL
    expect(fetch).toHaveBeenCalledTimes(1);
    const url = fetch.mock.calls[0][0];
    expect(url).toContain("/forecast?");
    expect(url).toContain("q=Nairobi");
    expect(url).toContain("units=metric");
  });

  test("getForecast throws specific error on 404", async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 404 });
    await expect(getForecast("NowhereVille")).rejects.toThrow(
      "Error fetching forecast: 404"
    );
  });
});
