# Go Rest API Automation - Nita Ambarwati

## DESCRIPTION
This project using **Jest** and generating an **HTML report**.

## Pre-requisites
- Node.js v18+
- npm v8+

## Project Setup
1. Clone the repository
`git clone <repository url>`
`cd gorest-api-automation`
2. Install dependencies
`npm install`

## Folder Structure
```
gorest-api-automation/
│
├─ endpoint/            # API wrapper endpoints
│   └─ auth/endpoints.js
├─ tests/               # API test files (e.g., user.test.js)
├─ utils/               # Test data & environment config
│   ├─ configEnv.js
│   └─ testData.js
├─ .env                 # environment variables (DO NOT COMMIT REAL TOKEN)
├─ jest.config.js       # Jest config with HTML reporter
└─ package.json
```

## RUNNING TESTS
1. Run all tests
`npm test`
2. Run specific test file
`npx jest tests/user.test.js`
3. View the HTML report
- The report is automatically generated at:
`/test-report.html`
- Open it in browser to see a visual report

## NOTE :
During testing period, Go REST public API occasionally returned **HTTP 500 errors** due to server instability.
Automation script follows the official API documentation and is expected to run normally once the API service is restored.
