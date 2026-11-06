const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:4174",
  },
  webServer: {
    command: "corepack yarn dev --host 127.0.0.1 --port 4174 --strictPort",
    url: "http://127.0.0.1:4174/login.html",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
