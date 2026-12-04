// Starts the password-recovery page and loads its shared styles and icons.

import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createApp } from "vue";
import Recovery from "./Recovery.vue";
createApp(Recovery).mount("#app");
