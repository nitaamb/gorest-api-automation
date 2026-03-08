module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],
  reporters: [
    "default",
    ["jest-html-reporter", {
      "pageTitle": "GoRest API Test Report - Nita",
      "outputPath": "./test-report.html"
    }]
  ]
};