const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 30000,
    testIsolation:false,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
    },


  },
  component: {
    viewportWidth: 1680,
    viewportHeight: 900,
  }



});

