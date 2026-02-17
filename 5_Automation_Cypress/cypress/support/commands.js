Cypress.Commands.add("goToLoginPage", (attempt = 1) => {
  const maxAttempts = 3;

  cy.request({
    method: "GET",
    url: "/login",
    failOnStatusCode: false,
  }).then((response) => {
    if (response.status === 200) {
      cy.visit("/login");
      cy.contains("Login to your account", { timeout: 10000 }).should(
        "be.visible",
      );
      return;
    }

    if (attempt < maxAttempts) {
      cy.wait(2000);
      cy.goToLoginPage(attempt + 1);
      return;
    }

    throw new Error(
      `Login page unavailable after ${maxAttempts} attempts. Last status: ${response.status}`,
    );
  });
});
