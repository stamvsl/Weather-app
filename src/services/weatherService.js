import axios from "axios";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeather = async (city) => {
  const key = process.env.REACT_APP_WEATHER_KEY;

  const response = await axios.get(API_URL, {
    params: {
      q: city,
      appid: key,
      units: "metric",
    },
  });

  return response.data;
};

export const fetchForecast = async (city) => {
  const key = process.env.REACT_APP_WEATHER_KEY;

  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/forecast",
    {
      params: {
        q: city,
        appid: key,
        units: "metric",
      },
    }
  );

  return response.data;
};
