<template>
  <div class="forecast">
    <div
      class="forecast-card"
      v-for="day in forecast"
      :key="day.date"
    >
      <h4>{{ day.date }}</h4>

      <img
        :src="'https:' + day.day.condition.icon"
        alt="Weather Icon"
      />

      <p><strong>{{ day.day.condition.text }}</strong></p>

      <p>🌡 Max: {{ day.day.maxtemp_c }}°C</p>

      <p>❄ Min: {{ day.day.mintemp_c }}°C</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  forecast: Array,
});
</script>

<style scoped>
.forecast {
  display: flex;
  gap: 15px;
  margin-top: 25px;
  overflow-x: auto;
}

.forecast-card {
  min-width: 140px;
  background: white;
  border-radius: 12px;
  padding: 15px;
  text-align: center;
  box-shadow: 0 3px 8px rgba(0,0,0,0.15);
}
.forecast {
  justify-content: center;
  flex-wrap: wrap;
}

.forecast-card img {
  width: 64px;
  height: 64px;
}
</style>