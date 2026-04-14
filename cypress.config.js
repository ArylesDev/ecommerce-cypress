const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // L'adresse de base de notre app
    baseUrl: "http://127.0.0.1:5500",
    // Dossier où sont nos tests
    specPattern: "cypress/e2e/**/*.cy.js",
  },
});
