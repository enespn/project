const User = require("../models/User");

async function findByEmail(email) {
  return User.findOne({ email });
}

async function createUser(data) {
  return User.create(data);
}

module.exports = {
  findByEmail,
  createUser,
};

