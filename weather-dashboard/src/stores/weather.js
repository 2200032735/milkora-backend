import { defineStore } from "pinia";
import { getCurrentWeather, getForecast } from "../api/weather";

export const useWeatherStore = defineStore("weather", {
  state: () => ({
    weather: null,
    forecast: [],
    loading: false,
    error: "",
  }),

  actions: {
    async fetchWeather(city) {
      this.loading = true;
      this.error = "";

      try {
        const current = await getCurrentWeather(city);
        const forecast = await getForecast(city);

        this.weather = current.data;
        this.forecast = forecast.data.list;
      } catch (e) {
        this.error = "City not found";
      } finally {
        this.loading = false;
      }
    },
  },
});