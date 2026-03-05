const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/userRepository");

async function registerUser({ fullname, email, password }) {
  const existingUser = await userRepository.findByEmail(email);
  if (existingUser) {
    return {
      statusCode: 400,
      payload: { message: "Email already exists" },
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await userRepository.createUser({
    fullname,
    email,
    passwordHash,
  });

  return {
    statusCode: 201,
    payload: { message: "User created successfully" },
  };
}

async function loginUser({ email, password }) {
  const user = await userRepository.findByEmail(email);
  if (!user) {
    return {
      statusCode: 400,
      payload: { message: "Invalid credentials" },
      token: null,
    };
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return {
      statusCode: 400,
      payload: { message: "Invalid credentials" },
      token: null,
    };
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "150m" },
  );

  return {
    statusCode: 200,
    payload: { success: true },
    token,
  };
}

module.exports = {
  registerUser,
  loginUser,
};

