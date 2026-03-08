function email() {
  const random = Math.floor(Math.random() * 100000);
  return `sqa${random}@mail.com`;
}

function validUserData() {
  return {
    name: "SQA AT API",
    email: email(),
    gender: "female",
    status: "active"
  };
}

function invalidUserData() {
  return {
    name: "SQA AT API",
    email: "invalid-email",
    gender: "female",
    status: "active"
  };
}

module.exports = {
  validUserData,
  invalidUserData
};