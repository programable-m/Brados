const { ApiError } = require("./errorHandler");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\s-]{7,20}$/;

function isValidDate(value) {
  const d = new Date(value);
  return value && !Number.isNaN(d.getTime());
}

/**
 * Shared date-range validation used by both /availability and /bookings.
 * Mirrors the client-side rules in js/booking.js, but this is the copy that
 * is actually authoritative.
 */
function validateDateRange(pickup, dropoff, errors) {
  if (!isValidDate(pickup)) {
    errors.pickupDate = "Please select a valid pick-up date.";
  } else if (new Date(pickup) < new Date(Date.now() - 5 * 60 * 1000)) {
    // small grace window for clock skew
    errors.pickupDate = "The pick-up date cannot be in the past.";
  }

  if (!isValidDate(dropoff)) {
    errors.dropoffDate = "Please select a valid drop-off date.";
  }

  if (isValidDate(pickup) && isValidDate(dropoff)) {
    const diffHours = (new Date(dropoff) - new Date(pickup)) / 36e5;
    if (diffHours <= 0) {
      errors.dropoffDate = "Drop-off must be after pick-up.";
    } else if (diffHours < 24) {
      errors.dropoffDate = "Minimum rental duration is 24 hours.";
    }
  }
}

function validateAvailabilityRequest(req, res, next) {
  const { pickup, dropoff } = req.body || {};
  const errors = {};
  validateDateRange(pickup, dropoff, errors);
  if (Object.keys(errors).length) {
    return next(new ApiError(422, "Please check the highlighted fields.", errors));
  }
  next();
}

function validateBookingRequest(req, res, next) {
  const { carId, customer, phone, email, pickupLocation, dropoffLocation, pickupDate, dropoffDate } = req.body || {};
  const errors = {};

  if (!carId || typeof carId !== "string") errors.carId = "A vehicle is required.";
  if (!customer || String(customer).trim().length < 2) errors.customer = "Please enter your full name.";
  if (!email || !EMAIL_RE.test(String(email).trim())) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_RE.test(String(phone).trim())) errors.phone = "Please enter a valid phone number.";
  if (!pickupLocation || !String(pickupLocation).trim()) errors.pickupLocation = "Pick-up location is required.";
  if (!dropoffLocation || !String(dropoffLocation).trim()) errors.dropoffLocation = "Drop-off location is required.";

  validateDateRange(pickupDate, dropoffDate, errors);

  if (Object.keys(errors).length) {
    return next(new ApiError(422, "Please check the highlighted fields.", errors));
  }
  next();
}

function validateContactRequest(req, res, next) {
  const { name, email, phone, message } = req.body || {};
  const errors = {};

  if (!name || String(name).trim().length < 2) errors.name = "Please enter your full name.";
  if (!email || !EMAIL_RE.test(String(email).trim())) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_RE.test(String(phone).trim())) errors.phone = "Please enter a valid phone number.";
  if (!message || String(message).trim().length < 10) errors.message = "Please write a short message.";

  if (Object.keys(errors).length) {
    return next(new ApiError(422, "Please check the highlighted fields.", errors));
  }
  next();
}

module.exports = {
  validateAvailabilityRequest,
  validateBookingRequest,
  validateContactRequest
};
