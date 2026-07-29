<template>
  <div class="search">
    <input
      v-model="city"
      @keyup.enter="search"
      type="text"
      placeholder="Enter city name"
    />

    <button @click="search">Search</button>
  </div>
</template>

<script setup>
import { ref } from "vue";

const emit = defineEmits(["search"]);

const city = ref("");

const search = () => {
  if (city.value.trim() !== "") {
    emit("search", city.value);
  }
};
</script>

<style scoped>
.search {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 20px 0;
}

input {
  padding: 10px;
  width: 250px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  padding: 10px 18px;
  background: #0077ff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #005ecc;
}
</style>