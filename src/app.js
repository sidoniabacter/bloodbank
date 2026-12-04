// Starts the prototype app page (screen menu + the mockup screens).

import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createApp } from "vue";
import AppScreens from "./AppScreens.vue";
createApp(AppScreens).mount("#app");
