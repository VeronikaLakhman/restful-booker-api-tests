# Restful-booker API Tests

Automated API tests for the [Restful-booker API] (https://restful-booker.herokuapp.com/apidoc/index.html) using JavaScript, Node.js 24, Fetch API, Mocha, Chai and Faker.js.

## Test Coverage

- Create authentication token
- Create booking
- Get booking by ID
- Update booking and verify persisted changes
- Delete booking
- Verify that a deleted booking returns 404

Tests validate status codes, response headers and response bodies. Faker.js generates test data and Mocha hooks manage authentication, setup and cleanup.

## Installation and Execution

Requires Node.js 24 and npm.

1. Install project dependencies:

   ```bash
   npm install
   ```

2. Run all tests:

   ```bash
   npm test
   ```

3. Run a specific test (optional):

   ```bash
   npm test -- --grep "should get a booking by ID"
   ```