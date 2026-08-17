const jwt = require("jsonwebtoken");
const { ApiError } = require("../middleware/errorHandler");

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      return next(new ApiError(500, "Admin credentials are not configured on the server."));
    }
    if (email !== adminEmail || password !== adminPassword) {
      return next(new ApiError(401, "Invalid email or password."));
    }

    const token = jwt.sign({ role: "admin", email }, process.env.JWT_SECRET, { expiresIn: "12h" });
    res.json({ success: true, data: { token } });
  } catch (err) {
    next(err);
  }
}

module.exports = { login };
