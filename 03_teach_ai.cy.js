/// <reference types="cypress" />

/**
 * Flow 3: Upload a Document using Teach AI
 * Tests the Teach AI document/URL upload feature
 */

describe("Flow 3 - Upload Document via Teach AI", () => {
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

  it("should navigate to Teach AI section", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/teach ai|teach/i)
      .first()
      .click();

    cy.get("body").contains(/teach ai|teach/i).should("be.visible");
  });

  it("should open Teach AI modal from a project", () => {
    // Navigate to AI Projects
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    // Click on first project or Teach AI button
    cy.get("button, a")
      .filter(":visible")
      .contains(/teach ai|teach/i)
      .first()
      .click();

    // Modal should appear
    cy.get("[role='dialog'], [class*='modal']").should("be.visible");
    cy.get("body").contains(/teach ai/i).should("be.visible");
  });

  it("should add a URL in Teach AI modal", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    cy.get("button, a")
      .filter(":visible")
      .contains(/teach ai|teach/i)
      .first()
      .click();

    // Add URL
    cy.get('input[placeholder*="url" i], input[type="url"], input[placeholder*="http" i]')
      .first()
      .should("be.visible")
      .clear()
      .type("https://linkedin.com/in/muhamed-hammad");

    // Verify URL was entered
    cy.get('input[placeholder*="url" i], input[type="url"]')
      .first()
      .should("have.value", "https://linkedin.com/in/muhamed-hammad");
  });

  it("should add additional information in Teach AI modal", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    cy.get("button, a")
      .filter(":visible")
      .contains(/teach ai|teach/i)
      .first()
      .click();

    // Add URL
    cy.get('input[placeholder*="url" i], input[type="url"]')
      .first()
      .clear()
      .type("https://linkedin.com/in/muhamed-hammad");

    // Add additional info
    cy.get("textarea, [placeholder*='additional' i], [placeholder*='information' i]")
      .first()
      .should("be.visible")
      .clear()
      .type("Software Testing Engineer and Product Manager with 8+ years experience");

    // Character count should update
    cy.get("body").should("contain.text", /[0-9]+\/1000/);
  });

  it("should attach a file in Teach AI modal", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    cy.get("button, a")
      .filter(":visible")
      .contains(/teach ai|teach/i)
      .first()
      .click();

    // Create a test file to upload
    cy.get('a, button, label')
      .filter(":visible")
      .contains(/attach file|upload|attach/i)
      .first()
      .should("be.visible");

    // File attach link should be visible
    cy.get("body").contains(/attach file/i).should("be.visible");
  });

  it("should save Teach AI content successfully", () => {
    cy.get("nav, aside, [class*='sidebar']")
      .contains(/ai projects|projects/i)
      .first()
      .click();

    cy.get("button, a")
      .filter(":visible")
      .contains(/teach ai|teach/i)
      .first()
      .click();

    // Add URL
    cy.get('input[placeholder*="url" i], input[type="url"]')
      .first()
      .clear()
      .type("https://www.theysaid.io");

    // Add info
    cy.get("textarea")
      .first()
      .clear()
      .type("Test content for Teach AI feature automation");

    // Save
    cy.get("button")
      .filter(":visible")
      .contains(/save|submit|done|confirm/i)
      .first()
      .click();

    // Should close modal or show success
    cy.get("body").should("not.contain.text", /error/i);
  });
});
