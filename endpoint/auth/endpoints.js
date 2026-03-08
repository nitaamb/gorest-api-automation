const configEnv = require("../../utils/configEnv");

const BASE_URL = configEnv.BASE_URL
const TOKEN = configEnv.API_TOKEN

async function createUser(data) {
  return fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: TOKEN
    },
    body: JSON.stringify(data)
  });
}

async function getUserDetails(id) {
  return fetch(`${BASE_URL}/${id}`, {
    headers: {
      Authorization: TOKEN
    }
  });
}

async function updateUserDetails(id, data) {
  return fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: TOKEN
    },
    body: JSON.stringify(data)
  });
}

async function deleteUser(id) {
  return fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: TOKEN
    }
  });
}

module.exports = {
  createUser,
  getUserDetails,
  updateUserDetails,
  deleteUser
};