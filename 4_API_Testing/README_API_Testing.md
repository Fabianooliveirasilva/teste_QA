# API Testing – Postman

## Objective

Validate key REST endpoints using a public practice API (**Reqres**) to demonstrate QA API fundamentals:

- Status code validation
- JSON structure validation
- Required field validation

## Tested Endpoints

1. `GET https://reqres.in/api/users?page=2`
2. `POST https://reqres.in/api/login` (valid)
3. `POST https://reqres.in/api/login` (invalid, without password)

## How to Run

1. Import the `QA_Reqres_Postman_Collection.json` file into Postman.
2. Run requests individually or use Collection Runner.
3. Review automated tests in the **Test Results** tab.

## Expected Result

- GET users: `200` + `data` array with users.
- POST valid login: `200` + `token`.
- POST invalid login: `400` + `error`.
