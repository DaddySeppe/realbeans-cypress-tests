const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "jsyp35",

  e2e: {
    baseUrl: "https://r1041316-realbeans.myshopify.com",
    viewportWidth: 1280,
    viewportHeight: 720,

    setupNodeEvents(on, config) {
      // event listeners
    },
  },
});