const jwt = require("jsonwebtoken");
const { ApiError } = require("./errorHandler");

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) return next(new ApiError(401, "Authentication required."));

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.role !== "admin") throw new Error("not admin");
    req.admin = payload;
    next();
  } catch (err) {
    next(new ApiError(401, "Invalid or expired token."));
  }
}

module.exports = { requireAdmin };
