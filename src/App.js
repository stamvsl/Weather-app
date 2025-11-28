import { useState } from "react";
import { Container } from "@mui/material";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { fetchWeather, fetchForecast } from "./services/weatherService";
import ForecastList from "./components/ForecastList";
import HourlyForecast from "./components/HourlyForecast";
import EmptyState from "./components/EmptyState";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSearch = async () => {
    if (!city) return;

    try {
      const current = await fetchWeather(city);
      const nextDays = await fetchForecast(city);

      setWeather(current);
      setForecast(nextDays);
    } catch (err) {
      alert("City not found");
    }
  };

  return (
    <>
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <SearchBar
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          onSearch={handleSearch}
        />
        {!weather && <EmptyState />}
        <WeatherCard weather={weather} />
        <ForecastList forecast={forecast} />
        <HourlyForecast forecast={forecast} />
      </Container>
    </>
  );
}
