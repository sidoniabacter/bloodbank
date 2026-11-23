// Starts the admin home page and loads its shared styles and icons.

import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createApp } from "vue";
import AdminHome from "./AdminHome.vue";
createApp(AdminHome).mount("#app");
