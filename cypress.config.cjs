const { defineConfig } = require('cypress');

module.exports = defineConfig({
  screenshotsFolder: 'cypress/results/screenshots',
  videosFolder: 'cypress/results/videos',
  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: 'cypress/integration/**/*.spec.{js,jsx}',
    supportFile: 'cypress/support/index.js',
  },
});
