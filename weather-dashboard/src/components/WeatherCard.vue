<template>
  <div class="card">
    <h2>{{ weather.location.name }}</h2>
    <p>{{ weather.location.region }}, {{ weather.location.country }}</p>

    <img :src="'https:' + weather.current.condition.icon" alt="Weather Icon" />

    <h3>{{ weather.current.temp_c }}°C</h3>

   <p>{{ weather.current.condition.text }}</p>

<p>🌡 Temperature: {{ weather.current.temp_c }}°C</p>

<p>🤗 Feels Like: {{ weather.current.feelslike_c }}°C</p>

<p>💧 Humidity: {{ weather.current.humidity }}%</p>

<p>🌬 Wind: {{ weather.current.wind_kph }} km/h</p>

<p>📈 Pressure: {{ weather.current.pressure_mb }} mb</p>

<p>👁 Visibility: {{ weather.current.vis_km }} km</p>

<p>☀ UV Index: {{ weather.current.uv }}</p>

<p>
  Last Updated:
  {{ weather.current.last_updated }}
</p>
<p v-if="forecast && forecast.length">
  🌅 Sunrise: {{ forecast[0].astro.sunrise }}
</p>

<p v-if="forecast && forecast.length">
  🌇 Sunset: {{ forecast[0].astro.sunset }}
</p>
<p v-if="forecast && forecast.length">
  🌧 Chance of Rain: {{ forecast[0].day.daily_chance_of_rain }}%
</p>


  </div>
</template>

<script setup>
defineProps({
  weather: Object,
  forecast: Array,
});
</script>

<style scoped>
.card {
  margin-top: 25px;
  padding: 30px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.95);
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

img {
  width: 100px;
  height: 100px;
}

img {
  width: 80px;
  height: 80px;
}
</style>