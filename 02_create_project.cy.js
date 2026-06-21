/// <reference types="cypress" />

/**
 * Flow 2: Create a Project
 * Tests the project creation flow in TheySaid app
 */

describe("Flow 2 - Create a Project", () => {
  beforeEach(() => {
    // Login before each test
    cy.visit("/login", { failOnStatusCode: false });

    cy.get('input[type="email"], input[name="email"], input[placeholder*="email" i]')
      .first()
      .should("be.visible")
      .clear()
      .type("muhamed.hammad92+test@gmail.com");

    cy.get('input[type="password"], input[name="password"]')
      .first()
      .should("be.visible")
      .clear()
      .type("Test@1234!");

    cy.get('button[type="submit"], button')
      .filter(":visible")
      .contains(/log in|sign in|continue/i)
      .first()
      .click();

    cy.url().should("not.include", "/login");
  });

  it("should navigate to AI Projects page", () => {
    cy.get("nav, aside, [class*='sidebar'], [class*='nav']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    cy.url().should("include", "/projects").or("contain", "project");
    cy.get("body").contains(/projects/i).should("be.visible");
  });

  it("should open the Add Project modal", () => {
    // Navigate to projects
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    // Click Add Project button
    cy.get("button, a")
      .filter(":visible")
      .contains(/add|new|create|\+ /i)
      .first()
      .click();

    // Modal or form should appear
    cy.get(
      "[role='dialog'], [class*='modal'], form, [class*='panel']"
    ).should("be.visible");
  });

  it("should create a new project successfully", () => {
    const projectName = `Test Project ${Date.now()}`;

    // Navigate to projects
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    // Click Add Project
    cy.get("button, a")
      .filter(":visible")
      .contains(/add|new|create|\+ /i)
      .first()
      .click();

    // Fill project name/question
    cy.get(
      "input[placeholder*='question' i], input[placeholder*='project' i], input[placeholder*='name' i], textarea"
    )
      .first()
      .should("be.visible")
      .clear()
      .type(projectName);

    // Submit / Save
    cy.get("button")
      .filter(":visible")
      .contains(/save|create|add|next|submit/i)
      .first()
      .click();

    // Verify project was created
    cy.get("body").should("contain.text", projectName);
  });

  it("should display newly created project in the list", () => {
    const projectName = `Cypress Project ${Date.now()}`;

    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    cy.get("button, a")
      .filter(":visible")
      .contains(/add|new|create|\+ /i)
      .first()
      .click();

    cy.get(
      "input[placeholder*='question' i], input[placeholder*='project' i], textarea"
    )
      .first()
      .clear()
      .type(projectName);

    cy.get("button")
      .filter(":visible")
      .contains(/save|create|add|next|submit/i)
      .first()
      .click();

    // Project should appear in list
    cy.get("[class*='project'], [class*='list'], table, ul")
      .should("contain.text", projectName);
  });
});
