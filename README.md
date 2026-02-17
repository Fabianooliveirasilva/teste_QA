# QA E-commerce Project

![QA](https://img.shields.io/badge/Focus-QA-blue)
![Cypress](https://img.shields.io/badge/Automation-Cypress-17202C)
![Postman](https://img.shields.io/badge/API-Postman-FF6C37)
![Status](https://img.shields.io/badge/Latest%20Run-2%20Passed-success)

End-to-end QA portfolio project covering manual testing, API testing, bug reporting, and basic Cypress automation using Automation Exercise and Reqres.

## Project Scope

- Manual functional testing for Login, Registration, Cart, and Checkout
- API testing with Postman (Reqres public API)
- Bug reporting in Jira-like format
- Basic Cypress E2E automation for login scenarios

## Tech Stack

- Documentation: Markdown, CSV
- API Testing: Postman
- Automation: Cypress
- Runtime: Node.js

## Repository Structure

- [1_TestPlan/Test_Plan_QA_Ecommerce.md](1_TestPlan/Test_Plan_QA_Ecommerce.md)
- [2_TestCases/Test_Cases_QA_Ecommerce.csv](2_TestCases/Test_Cases_QA_Ecommerce.csv)
- [3_BugReports/Bug_Report_Log.md](3_BugReports/Bug_Report_Log.md)
- [4_API_Testing/README_API_Testing.md](4_API_Testing/README_API_Testing.md)
- [4_API_Testing/QA_Reqres_Postman_Collection.json](4_API_Testing/QA_Reqres_Postman_Collection.json)
- [5_Automation_Cypress/Execution_Report_Cypress.md](5_Automation_Cypress/Execution_Report_Cypress.md)
- [5_Automation_Cypress/README_Automation_Cypress.md](5_Automation_Cypress/README_Automation_Cypress.md)
- [SUMMARY.md](SUMMARY.md)

## Automation Quick Start

From [5_Automation_Cypress](5_Automation_Cypress):

1. Install dependencies:
   - `npm install`
2. Optional (to run valid login scenario):
   - `export CYPRESS_LOGIN_EMAIL="your-valid-email"`
   - `export CYPRESS_LOGIN_PASSWORD="your-valid-password"`
3. Run Cypress:
   - `npm run cy:open` (interactive)
   - `npm run cy:run` (headless)

## Latest Automation Status

- Login suite validated with environment credentials
- Result: 2 passed, 0 failed, 0 pending

## How to Present in an Interview

- Start with scope: explain coverage across manual tests, API tests, bug logging, and automation.
- Show traceability: walk through plan → test cases → bugs → automated evidence.
- Highlight quality mindset: mention risk analysis, acceptance criteria, and reproducible execution steps.
- Demonstrate ownership: run `npm run cy:run` live and open the report in [5_Automation_Cypress/Execution_Report_Cypress.md](5_Automation_Cypress/Execution_Report_Cypress.md).
