const endpoints = require("../endpoint/auth/endpoints");
const { validUserData, invalidUserData } = require("../utils/testData");

let userId;
const data = {
    invalidId : '15045',
    name : 'Test API Nita'
};

describe("Go REST API Automation - Nita", () => {
  test("Create new user with valid data - POST", async () => {
    const response = await endpoints.createUser(validUserData());
    expect(response.status).toBe(201);
    const body = await response.json();
    userId = body.id;
    expect(body.name).toBeDefined();
    expect(body.email).toBeDefined();
    expect(body.gender).toBeDefined();
    expect(body.status).toBeDefined();
  });
  test("Create new user with invalid email - POST", async () => {
    const response = await endpoints.createUser(invalidUserData());
    expect(response.status).toBe(422);
  });
  test("Get user details - GET", async () => {
    const response = await endpoints.getUserDetails(userId);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(userId);
  });
  test("Get not existing user - GET", async () => {
    const response = await endpoints.getUserDetails(data.invalidId);
    expect(response.status).toBe(404);
  });
  test("Update user details - PUT", async () => {
    const response = await endpoints.updateUserDetails(userId, data.name);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.name).toBe(data.name);
  });
  test("Delete user - DELETE", async () => {
    const response = await endpoints.deleteUser(userId);
    expect(response.status).toBe(204);
  });
  test("Delete non existing user - DELETE", async () => {
    const response = await endpoints.deleteUser(data.invalidId);
    expect(response.status).toBe(404);
  });
});