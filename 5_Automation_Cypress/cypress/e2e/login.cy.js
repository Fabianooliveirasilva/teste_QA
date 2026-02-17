describe("Login - Automation Exercise", () => {
  it("should log in with valid credentials", function () {
    const loginEmail = Cypress.env("LOGIN_EMAIL");
    const loginPassword = Cypress.env("LOGIN_PASSWORD");

    if (!loginEmail || !loginPassword) {
      this.skip();
    }

    cy.goToLoginPage();

    cy.get('input[data-qa="login-email"]').type(loginEmail);
    cy.get('input[data-qa="login-password"]').type(loginPassword);
    cy.get('button[data-qa="login-button"]').click();

    cy.contains("Logged in as").should("be.visible");
  });

  it("should display an error with invalid credentials", () => {
    cy.goToLoginPage();

    cy.get('input[data-qa="login-email"]').type("qa.tester@example.com");
    cy.get('input[data-qa="login-password"]').type("invalid-password");
    cy.get('button[data-qa="login-button"]').click();

    cy.contains("Your email or password is incorrect!").should("be.visible");
  });
});
