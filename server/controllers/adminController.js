const crypto = require("crypto");
const store = require("../utils/store");
const { ApiError } = require("../middleware/errorHandler");

const VALID_STATUSES = ["pending", "confirmed", "cancelled", "completed"];

async function listBookings(req, res, next) {
  try {
    const bookings = await store.read("bookings");
    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
}

async function updateBookingStatus(req, res, next) {
  try {
    const { status } = req.body || {};
    if (!VALID_STATUSES.includes(status)) {
      return next(new ApiError(422, "Invalid status.", { status: `Status must be one of: ${VALID_STATUSES.join(", ")}` }));
    }
    const bookings = await store.read("bookings");
    const booking = bookings.find((b) => b.id === req.params.id);
    if (!booking) return next(new ApiError(404, "Booking not found."));

    booking.status = status;
    booking.updatedAt = new Date().toISOString();
    await store.write("bookings", bookings);

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

async function createCar(req, res, next) {
  try {
    const cars = await store.read("cars");
    const payload = req.body || {};
    if (!payload.brand || !payload.model || !payload.pricePerDay) {
      return next(new ApiError(422, "brand, model and pricePerDay are required."));
    }
    const car = {
      id: payload.id || crypto.randomUUID(),
      availability: true,
      images: [],
      features: [],
      ...payload
    };
    cars.push(car);
    await store.write("cars", cars);
    res.status(201).json({ success: true, data: car });
  } catch (err) {
    next(err);
  }
}

async function updateCar(req, res, next) {
  try {
    const cars = await store.read("cars");
    const car = cars.find((c) => c.id === req.params.id);
    if (!car) return next(new ApiError(404, "Vehicle not found."));
    Object.assign(car, req.body || {});
    await store.write("cars", cars);
    res.json({ success: true, data: car });
  } catch (err) {
    next(err);
  }
}

async function deleteCar(req, res, next) {
  try {
    const cars = await store.read("cars");
    const next_ = cars.filter((c) => c.id !== req.params.id);
    if (next_.length === cars.length) return next(new ApiError(404, "Vehicle not found."));
    await store.write("cars", next_);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { listBookings, updateBookingStatus, createCar, updateCar, deleteCar };
