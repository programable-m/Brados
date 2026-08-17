const express = require("express");
const { checkAvailability } = require("../controllers/availabilityController");
const { validateAvailabilityRequest } = require("../middleware/validate");

const router = express.Router();

router.post("/", validateAvailabilityRequest, checkAvailability);

module.exports = router;
