# Test Plan – QA E-commerce Project

## 1. Objective

Define the test strategy to validate the functional quality of the **Automation Exercise** website (https://automationexercise.com), ensuring a stable user experience across critical business flows: authentication, registration, cart, and checkout.

## 2. Scope

### Included

- Front-end functional testing and basic business rule validations.
- Manual testing for:
  - Login
  - Registration
  - Cart
  - Checkout
- API testing with Postman (public support API: https://reqres.in).
- Basic Cypress E2E automation for the login flow.

### Excluded

- Performance and load testing.
- Advanced security testing (pentesting).
- Native mobile compatibility testing.
- Integration with real external payment systems.

## 3. Tested Features

1. **Login**
   - Valid and invalid login.
   - Error messages.
   - Session persistence.
2. **Registration**
   - New user sign-up.
   - Required field validation.
   - Format restrictions.
3. **Cart**
   - Add/remove products.
   - Quantity updates.
   - Total calculation.
4. **Checkout**
   - End-to-end purchase flow.
   - Required data validation.
   - Final confirmation.

## 4. Test Types

- **Functional**: validation of requirements and expected behavior by module.
- **Regression**: verification of critical features after changes.
- **Exploratory**: detection of issues not covered by formal test cases.
- **API**: validation of endpoints, status codes, and JSON structure.

## 5. Test Environment

- Browsers: Chrome (primary), Firefox (quick regression).
- Reference OS: Windows 11 / Linux.
- Tools:
  - Documentation management: Markdown/CSV
  - API Testing: Postman
  - Automation: Cypress
  - Repository: GitHub

## 6. Acceptance Criteria

- 100% of critical cases (login, registration, cart, checkout) executed.
- Expected minimum pass rate: 95% for blocking cases.
- No critical bugs open before cycle closure.
- Execution evidence available (screenshots/logs when applicable).

## 7. Entry and Exit Criteria

### Entry

- Stable and available environment.
- Test data prepared.
- Test cases reviewed.

### Exit

- Test cases executed and documented.
- Bugs reported with severity/priority.
- Final cycle result published in summary report.

## 8. Risks

- External environment instability.
- Non-reusable test data due to duplication.
- UI changes impacting automation selectors.
- Third-party dependency for API responses.

## 9. Risk Mitigation

- Re-run tests in different time windows.
- Use unique data per execution.
- Perform periodic maintenance of Cypress scripts.
- Version Postman collections and keep evidence under control.

## 10. Deliverables

- Test plan.
- Test cases (CSV).
- Bug report (Jira-like format).
- Exportable Postman collection.
- Basic Cypress suite.
- Professional project README.
