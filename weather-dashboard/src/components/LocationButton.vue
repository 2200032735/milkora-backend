<template>
  <button class="location-btn" @click="getLocation">
    📍 Current Location
  </button>
</template>

<script setup>
const emit = defineEmits(["location"]);

const getLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      emit("location", {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      });
    },
    () => {
      alert("Unable to get your location.");
    }
  );
};
</script>

<style scoped>
.location-btn {
  padding: 10px 18px;
  border: none;
  background: #ef4444;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: 0.3s;
}

.location-btn:hover {
  background: #dc2626;
  transform: scale(1.05);
}
</style>