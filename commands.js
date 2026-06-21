// ***********************************************
// Custom commands for TheySaid E2E tests
// ***********************************************

/**
 * Custom command: Login
 * Reusable login command to avoid repetition
 */
Cypress.Commands.add("login", (email, password) => {
  const userEmail = email || "muhamed.hammad92+test@gmail.com";
  const userPassword = password || "Test@1234!";

  cy.visit("/login", { failOnStatusCode: false });

  cy.get(
    'input[type="email"], input[name="email"], input[placeholder*="email" i]'
  )
    .first()
    .should("be.visible")
    .clear()
    .type(userEmail);

  cy.get('input[type="password"], input[name="password"]')
    .first()
    .should("be.visible")
    .clear()
    .type(userPassword);

  cy.get("button")
    .filter(":visible")
    .contains(/log in|sign in|continue/i)
    .first()
    .click();

  cy.url().should("not.include", "/login");
});

/**
 * Custom command: Navigate to section
 */
Cypress.Commands.add("navigateTo", (section) => {
  cy.get("nav, aside, [class*='sidebar']")
    .contains(new RegExp(section, "i"))
    .first()
    .click();
});

/**
 * Custom command: Create a project
 */
Cypress.Commands.add("createProject", (projectName) => {
  cy.navigateTo("ai projects");

  cy.get("button, a")
    .filter(":visible")
    .contains(/add|new|create|\+ /i)
    .first()
    .click();

  cy.get(
    "input[placeholder*='question' i], input[placeholder*='project' i], textarea"
  )
    .first()
    .should("be.visible")
    .clear()
    .type(projectName);

  cy.get("button")
    .filter(":visible")
    .contains(/save|create|add|next|submit/i)
    .first()
    .click();
});
