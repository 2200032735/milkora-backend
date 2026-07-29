import axios from "axios";

const API_KEY = "f7bf18a7957e49fa9a9115115262907";

const api = axios.create({
  baseURL: "https://api.weatherapi.com/v1",
});

export const getCurrentWeather = (city) => {
  return api.get("/current.json", {
    params: {
      key: API_KEY,
      q: city,
      aqi: "yes",
    },
  });
};

export const getForecast = (city) => {
  return api.get("/forecast.json", {
    params: {
      key: API_KEY,
      q: city,
      days: 5,
      aqi: "yes",
      alerts: "no",
    },
  });
};