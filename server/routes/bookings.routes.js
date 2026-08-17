const express = require("express");
const { createBooking, getBooking } = require("../controllers/bookingsController");
const { validateBookingRequest } = require("../middleware/validate");
const { rateLimiter } = require("../middleware/rateLimiter");

const router = express.Router();
const bookingLimiter = rateLimiter({ windowMs: 60_000, max: 8 });

router.post("/", bookingLimiter, validateBookingRequest, createBooking);
router.get("/:id", getBooking);

module.exports = router;
