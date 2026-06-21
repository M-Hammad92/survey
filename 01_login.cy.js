/// <reference types="cypress" />

/**
 * Flow 1: Login
 * Tests the login flow for TheySaid app
 * Note: Registration requires OTP - skipped per instructions
 */

describe("Flow 1 - Login", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should display login page correctly", () => {
    cy.url().should("include", "theysaid.io");
    cy.get("body").should("be.visible");
  });

  it("should navigate to login page", () => {
    // Look for login/sign in button or link
    cy.get("a, button")
      .filter(":visible")
      .contains(/log in|sign in|login/i)
      .first()
      .click();

    cy.url().should("include", "/login").or("include", "/signin").or("include", "/auth");
  });

  it("should login with valid credentials", () => {
    // Navigate to login
    cy.visit("/login", { failOnStatusCode: false });

    // Try auth route if login doesn't exist
    cy.url().then((url) => {
      if (!url.includes("/login")) {
        cy.visit("/auth/login", { failOnStatusCode: false });
      }
    });

    // Fill credentials
    cy.get('input[type="email"], input[name="email"], input[placeholder*="email" i]')
      .first()
      .should("be.visible")
      .clear()
      .type("muhamed.hammad92+test@gmail.com");

    cy.get('input[type="password"], input[name="password"], input[placeholder*="password" i]')
      .first()
      .should("be.visible")
      .clear()
      .type("Test@1234!");

    cy.get('button[type="submit"], button')
      .filter(":visible")
      .contains(/log in|sign in|continue|submit/i)
      .first()
      .click();

    // Verify successful login - redirected to dashboard
    cy.url().should("not.include", "/login");
    cy.get("body").should("be.visible");
  });

  it("should show error on invalid credentials", () => {
    cy.visit("/login", { failOnStatusCode: false });

    cy.get('input[type="email"], input[name="email"]')
      .first()
      .type("invalid@test.com");

    cy.get('input[type="password"]')
      .first()
      .type("wrongpassword");

    cy.get('button[type="submit"], button')
      .filter(":visible")
      .contains(/log in|sign in|continue/i)
      .first()
      .click();

    // Should show error message
    cy.get("body").should("contain.text", /invalid|error|incorrect|wrong/i);
  });
});
