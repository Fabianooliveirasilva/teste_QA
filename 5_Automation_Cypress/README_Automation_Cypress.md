# Cypress Automation – QA E-commerce

## Objective

Run basic E2E automation for the login flow on [Automation Exercise](https://automationexercise.com), covering:

- Login with valid credentials
- Login with invalid credentials

## Prerequisites

- Node.js 18+
- npm 9+

## Installation

In the `5_Automation_Cypress` directory:

```bash
npm install
```

## Execution

To also validate the **valid** login scenario, export first:

```bash
export CYPRESS_LOGIN_EMAIL="your-valid-email"
export CYPRESS_LOGIN_PASSWORD="your-valid-password"
```

Interactive mode:

```bash
npm run cy:open
```

Headless mode:

```bash
npm run cy:run
```

## Main Files

- `cypress/e2e/login.cy.js` – login E2E scenarios
- `cypress/support/commands.js` – custom navigation command
- `cypress.config.js` – Cypress global configuration

## Note

Valid login data may need to be adjusted to an existing account in the test environment.
