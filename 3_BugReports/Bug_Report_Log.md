# Bug Report Log (Jira-like Format)

> Note: issues documented as a **professional QA execution simulation** for junior portfolio purposes.

---

## BUG-001

**Title:** 500 error when trying to complete checkout  
**Priority:** High  
**Severity:** Critical  
**Environment:** Chrome 120 – Windows 11

**Steps to Reproduce:**

1. Valid login.
2. Add a product to cart.
3. Go to Checkout.
4. Click “Place Order”.

**Actual Result:** Internal 500 error is displayed.  
**Expected Result:** Purchase confirmation and order number are displayed.  
**Status:** Open

---

## BUG-002

**Title:** Error message not visible on login with invalid credentials  
**Priority:** Medium  
**Severity:** High  
**Environment:** Firefox 122 – Linux

**Steps to Reproduce:**

1. Open the login screen.
2. Enter a valid email and incorrect password.
3. Click “Login”.

**Actual Result:** The form does not proceed, but no clear error message is shown.  
**Expected Result:** Visible and descriptive error message (“Invalid credentials”).  
**Status:** Open

---

## BUG-003

**Title:** Cart total is not updated after removing a product  
**Priority:** High  
**Severity:** High  
**Environment:** Chrome 120 – Linux

**Steps to Reproduce:**

1. Add two products to the cart.
2. Remove one of them.
3. Check the final total.

**Actual Result:** The total still includes the removed product amount.  
**Expected Result:** Total is recalculated in real time after removal.  
**Status:** Open

---

## BUG-004

**Title:** Registration allows invalid email format  
**Priority:** Medium  
**Severity:** Medium  
**Environment:** Edge 121 – Windows 11

**Steps to Reproduce:**

1. Go to Signup.
2. Enter a valid name.
3. Enter an email without “@” (e.g., user.domain.com).
4. Submit the form.

**Actual Result:** The system allows proceeding with an invalid email.  
**Expected Result:** Submission is blocked and format validation is shown.  
**Status:** Open

---

## BUG-005

**Title:** Checkout button remains disabled after returning from payment page  
**Priority:** Medium  
**Severity:** High  
**Environment:** Chrome 120 – Windows 11

**Steps to Reproduce:**

1. Start checkout with a valid cart.
2. Navigate to payment screen.
3. Return using the browser “Back” button.
4. Try to continue checkout.

**Actual Result:** Checkout button remains disabled without reason.  
**Expected Result:** Button is enabled to continue the flow normally.  
**Status:** Open

---

## Automated Execution Evidence (Cypress)

**Date:** 17/02/2026  
**Suite:** `login.cy.js`  
**Command:** `npm run cy:run`  
**Result:** 2 tests executed | 2 passed | 0 failed | 0 pending

**Validated Coverage:**

1. Login with valid credentials (pass).
2. Login with invalid credentials (pass).

**Notes:**

- Run performed in headless mode (Electron).
- Evidence suitable for a junior QA portfolio.
- Latest execution confirmed with environment credentials configured.
