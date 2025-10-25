const { defineConfig } = require("cypress");
import { allureCypress } from "allure-cypress/reporter";

export default {
  e2e: {
    setupNodeEvents(on, config) {
      allureCypress(on, config, {
        resultsDir: "allure-results",
      });
      return config;
    },
    baseUrl: 'https://trytestingthis.netlify.app/'
  },
};

