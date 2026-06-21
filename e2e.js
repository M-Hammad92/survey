// ***********************************************************
// This file is processed and loaded automatically before
// your test files. Put global configuration and behavior
// that modifies Cypress here.
// ***********************************************************

import "./commands";

// Suppress uncaught exception errors from the app
Cypress.on("uncaught:exception", (err, runnable) => {
  // Return false to prevent Cypress from failing the test
  return false;
});
