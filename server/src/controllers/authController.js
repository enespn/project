const authService = require("../services/authService");

async function register(req, res) {
  try {
    const { fullname, email, password } = req.body;
    const result = await authService.registerUser({ fullname, email, password });
    return res.status(result.statusCode).json(result.payload);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser({ email, password });

    if (result.token) {
      res.cookie("token", result.token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
      });
    }

    return res.status(result.statusCode).json(result.payload);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function logout(req, res) {
  res.clearCookie("token");
  return res.json({ message: "Logged out" });
}

async function me(req, res) {
  return res.json({ message: "Giriş yapılmış" });
}

module.exports = {
  register,
  login,
  logout,
  me,
};

