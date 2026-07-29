<template>
  <div class="container">
    <h1 class="dashboard-title">
  <i class="fas fa-cloud-sun weather-logo"></i>
  Weather Dashboard
</h1>

    <div class="actions">
      <SearchBar @search="searchCity" />

      <button class="theme-btn" @click="toggleTheme">
        {{ darkMode ? "☀️ Light" : "🌙 Dark" }}
      </button>

      <button class="refresh-btn" @click="refreshWeather">
        🔄 Refresh
      </button>
      <LocationButton @location="getCurrentLocation" />
    </div>

    <!-- Recent Searches -->
    <div
      v-if="recentSearches.length"
      class="recent"
    >
      <h3>Recent Searches</h3>

      <button
        v-for="city in recentSearches"
        :key="city"
        class="recent-btn"
        @click="searchCity(city)"
      >
        {{ city }}
      </button>
    </div>

    <LoadingSpinner v-if="loading" />

    <p
      v-if="error"
      class="error"
    >
      {{ error }}
    </p>
    <div
  v-if="weather"
  class="datetime"
>
  <h3>📅 {{ currentDate }}</h3>
  <h3>🕒 {{ currentTime }}</h3>
</div>

    <WeatherCard
  v-if="weather"
  :weather="weather"
  :forecast="forecast"
/>

    <ForecastCard
      v-if="forecast.length"
      :forecast="forecast"
    />
    <footer
  v-if="weather"
  class="footer"
>
  <hr />

  <h3>Weather Dashboard</h3>

  <p>
    Developed by <strong>Shashank Reddy</strong>
  </p>

  <p>
    Built with Vue 3 • Pinia • WeatherAPI • Vite
  </p>

  <p>
    © 2026 All Rights Reserved
  </p>
</footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useWeatherStore } from "../stores/weatherStore";

import SearchBar from "../components/SearchBar.vue";
import WeatherCard from "../components/WeatherCard.vue";
import ForecastCard from "../components/ForecastCard.vue";
import LoadingSpinner from "../components/LoadingSpinner.vue";
import LocationButton from "../components/LocationButton.vue";

import { getCurrentWeather, getForecast } from "../api/weather";

// Pinia Store
const weatherStore = useWeatherStore();

const weather = computed(() => weatherStore.weather);
const forecast = computed(() => weatherStore.forecast);

const loading = ref(false);
const error = ref("");

const darkMode = ref(false);
const recentSearches = ref([]);
const currentTime = ref("");
const currentDate = ref("");

let timer = null;

const updateDateTime = () => {
  const now = new Date();

  currentTime.value = now.toLocaleTimeString();

  currentDate.value = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Dark Mode
const toggleTheme = () => {
  darkMode.value = !darkMode.value;

  if (darkMode.value) {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};

// Search Weather
const searchCity = async (city) => {
  loading.value = true;
  error.value = "";

  try {
    const response = await getCurrentWeather(city);

    weatherStore.setWeather(response.data);

    const forecastResponse = await getForecast(city);

    weatherStore.setForecast(
      forecastResponse.data.forecast.forecastday
    );

    // Save Recent Searches
    if (!recentSearches.value.includes(city)) {
      recentSearches.value.unshift(city);

      if (recentSearches.value.length > 5) {
        recentSearches.value.pop();
      }

      localStorage.setItem(
        "recentCities",
        JSON.stringify(recentSearches.value)
      );
    }
  } catch (err) {
    error.value = "❌ City not found. Please enter a valid city.";

    weatherStore.clearWeather();
  } finally {
    loading.value = false;
  }
};

// Refresh Weather
const refreshWeather = async () => {
  if (weather.value) {
    await searchCity(weather.value.location.name);
  }
};
// Current Location Weather
const getCurrentLocation = async ({ lat, lon }) => {
  loading.value = true;
  error.value = "";

  try {
    const response = await getCurrentWeather(`${lat},${lon}`);
    weatherStore.setWeather(response.data);

    const forecastResponse = await getForecast(`${lat},${lon}`);
    weatherStore.setForecast(
      forecastResponse.data.forecast.forecastday
    );
  } catch (err) {
    error.value = "Unable to fetch current location weather.";
  } finally {
    loading.value = false;
  }
};

// Load Recent Searches
onMounted(() => {
  const cities = JSON.parse(localStorage.getItem("recentCities"));

  if (cities) {
    recentSearches.value = cities;
  }

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    darkMode.value = true;
    document.body.classList.add("dark");
  }

  updateDateTime();

  timer = setInterval(updateDateTime, 1000);
});
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: auto;
  padding: 30px;
  text-align: center;
}

h1 {
  font-size: 60px;
  font-weight: bold;
  margin-bottom: 25px;
}
.dashboard-title {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 18px;
  font-size: 64px;
  letter-spacing: 1px;
}
.weather-logo {
  color: #fbbf24;
  font-size: 60px;
  filter: drop-shadow(0 0 10px rgba(251, 191, 36, 0.6));
  animation: floatLogo 3s ease-in-out infinite;
}

@keyframes floatLogo {
  0% {
    transform: translateY(0px);
  }

  50% {
    transform: translateY(-8px);
  }

  100% {
    transform: translateY(0px);
  }
}
.actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.theme-btn {
  padding: 10px 18px;
  border: none;
  background: #111827;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: 0.3s;
}

.theme-btn:hover {
  transform: scale(1.05);
}

.refresh-btn {
  padding: 10px 18px;
  border: none;
  background: #22c55e;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: 0.3s;
}

.refresh-btn:hover {
  background: #16a34a;
  transform: scale(1.05);
}

.recent {
  margin-bottom: 25px;
}

.recent h3 {
  margin-bottom: 15px;
}

.recent-btn {
  margin: 6px;
  padding: 8px 15px;
  border: none;
  border-radius: 20px;
  background: #2563eb;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}

.recent-btn:hover {
  background: #1d4ed8;
  transform: scale(1.05);
}

.error {
  color: #dc2626;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 20px;
}
.datetime {
  margin-bottom: 20px;
  color: #111827;
}

.datetime h3 {
  margin: 5px;
  font-size: 20px;
  font-weight: 600;
}

body.dark .datetime {
  color: white;
}

.footer {
  margin-top: 60px;
  padding: 30px 20px;
  text-align: center;
}

.footer hr {
  margin-bottom: 25px;
  border: none;
  border-top: 1px solid rgba(255,255,255,.2);
}

.footer h3 {
  font-size: 28px;
  margin-bottom: 12px;
}

.footer p {
  margin: 8px 0;
  font-size: 16px;
  opacity: .9;
}

.footer strong {
  color: #2563eb;
}

body.dark .footer {
  color: white;
}

@media (max-width: 768px) {
  h1 {
    font-size: 40px;
  }

  .actions {
    flex-direction: column;
  }

  .theme-btn,
  .refresh-btn {
    width: 200px;
  }
  



}
</style>