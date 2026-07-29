import { defineStore } from "pinia";

export const useWeatherStore = defineStore("weather", {
  state: () => ({
    weather: null,
    forecast: [],
  }),

  actions: {
    setWeather(data) {
      this.weather = data;
    },

    setForecast(data) {
      this.forecast = data;
    },

    clearWeather() {
      this.weather = null;
      this.forecast = [];
    },
  },
});