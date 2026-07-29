import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import Details from "../views/Details.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: Home,
    },
    {
      path: "/details",
      component: Details,
    },
  ],
});

export default router;