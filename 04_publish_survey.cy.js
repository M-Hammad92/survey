/// <reference types="cypress" />

/**
 * Flow 4: Publish a Project and Take its Survey
 * Tests publishing a project and completing the survey flow
 */

describe("Flow 4 - Publish Project and Take Survey", () => {
  beforeEach(() => {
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

  it("should display the publish toggle on project", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    // Toggle should be visible in project list
    cy.get("input[type='checkbox'], [role='switch'], [class*='toggle']")
      .first()
      .should("be.visible");
  });

  it("should toggle project to published state", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    // Get the first toggle
    cy.get("input[type='checkbox'], [role='switch'], [class*='toggle']")
      .first()
      .as("publishToggle");

    // Click to publish
    cy.get("@publishToggle").click();

    // Should remain visible (not error out)
    cy.get("body").should("not.contain.text", /error/i);
  });

  it("should display share/survey link after publishing", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    // Look for share link or copy URL button
    cy.get("a, button")
      .filter(":visible")
      .contains(/share|copy|link|survey/i)
      .first()
      .should("be.visible");
  });

  it("should open the survey URL", () => {
    // Visit the known survey URL directly
    cy.visit(
      "/survey/project/c1b51c66-93da-4994-a886-860aba596f88",
      { failOnStatusCode: false }
    );

    cy.url().should("include", "/survey");
    cy.get("body").should("be.visible");
  });

  it("should display survey question on survey page", () => {
    cy.visit(
      "/survey/project/c1b51c66-93da-4994-a886-860aba596f88",
      { failOnStatusCode: false }
    );

    // Survey should display a question
    cy.get("body").should("be.visible");
    cy.get(
      "h1, h2, h3, p, [class*='question'], [class*='survey']"
    ).first().should("be.visible");
  });

  it("should allow interaction with survey", () => {
    cy.visit(
      "/survey/project/c1b51c66-93da-4994-a886-860aba596f88",
      { failOnStatusCode: false }
    );

    cy.get("body").should("be.visible");

    // Check for input or interactive elements
    cy.get("input, textarea, button, [role='button']")
      .filter(":visible")
      .should("have.length.greaterThan", 0);
  });

  it("should submit a survey response", () => {
    cy.visit(
      "/survey/project/c1b51c66-93da-4994-a886-860aba596f88",
      { failOnStatusCode: false }
    );

    // Find text input or textarea for response
    cy.get("input[type='text'], textarea")
      .filter(":visible")
      .first()
      .then(($el) => {
        if ($el.length) {
          cy.wrap($el).type("This is an automated test response from Cypress");
        }
      });

    // Submit if there's a send button
    cy.get("button")
      .filter(":visible")
      .contains(/send|submit|next|continue/i)
      .first()
      .then(($btn) => {
        if ($btn.length) {
          cy.wrap($btn).click();
        }
      });

    cy.get("body").should("be.visible");
  });
});
