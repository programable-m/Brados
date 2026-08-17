const express = require("express");
const { login } = require("../controllers/authController");
const { rateLimiter } = require("../middleware/rateLimiter");

const router = express.Router();
const loginLimiter = rateLimiter({ windowMs: 60_000, max: 10 });

router.post("/login", loginLimiter, login);

module.exports = router;
