const crypto = require("crypto");
const store = require("../utils/store");
const { isCarAvailable } = require("../utils/availability");
const { calculatePrice } = require("../utils/pricing");
const { ApiError } = require("../middleware/errorHandler");

/**
 * POST /api/bookings
 * The server is the single source of truth for availability and price.
 * Any `totalPrice` sent by the client is ignored.
 */
async function createBooking(req, res, next) {
  try {
    const {
      carId, customer, phone, email,
      pickupLocation, dropoffLocation, pickupDate, dropoffDate, extras
    } = req.body;

    const [cars, bookings] = await Promise.all([store.read("cars"), store.read("bookings")]);
    const car = cars.find((c) => c.id === carId);
    if (!car) return next(new ApiError(404, "Vehicle not found."));

    if (car.availability === false || !isCarAvailable(carId, pickupDate, dropoffDate, bookings)) {
      return next(new ApiError(409, "This vehicle is unavailable for your selected dates.", {
        dropoffDate: "This vehicle is unavailable for your selected dates."
      }));
    }

    const price = calculatePrice(car, pickupDate, dropoffDate, extras);

    const booking = {
      id: crypto.randomUUID(),
      customer: String(customer).trim(),
      phone: phone ? String(phone).trim() : "",
      email: String(email).trim(),
      carId,
      pickupLocation: String(pickupLocation).trim(),
      dropoffLocation: String(dropoffLocation).trim(),
      pickupDate,
      dropoffDate,
      status: "pending",
      pricing: price,
      totalPrice: price.total,
      createdAt: new Date().toISOString()
    };

    bookings.push(booking);
    await store.write("bookings", bookings);

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

async function getBooking(req, res, next) {
  try {
    const bookings = await store.read("bookings");
    const booking = bookings.find((b) => b.id === req.params.id);
    if (!booking) return next(new ApiError(404, "Booking not found."));
    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

module.exports = { createBooking, getBooking };
