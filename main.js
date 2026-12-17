import { createApp } from "vue";
import App from "./App.vue";
import tokens from "./palette-tokens.json";
import "./style.css";
for (const [key, value] of Object.entries(tokens[0].colors))
  document.documentElement.style.setProperty("--" + key, value);
createApp(App).mount("#app");
