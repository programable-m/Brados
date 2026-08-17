const express = require("express");
const { sendContact } = require("../controllers/contactController");
const { validateContactRequest } = require("../middleware/validate");
const { rateLimiter } = require("../middleware/rateLimiter");

const router = express.Router();
const contactLimiter = rateLimiter({ windowMs: 60_000, max: 5 });

router.post("/", contactLimiter, validateContactRequest, sendContact);

module.exports = router;
