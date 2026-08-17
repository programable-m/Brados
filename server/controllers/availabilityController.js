const store = require("../utils/store");
const { isCarAvailable } = require("../utils/availability");
const { ApiError } = require("../middleware/errorHandler");

/**
 * POST /api/availability
 * body: { pickup, dropoff, carId? }
 * If carId is given, returns availability for that single car.
 * Otherwise returns availability for the whole fleet.
 */
async function checkAvailability(req, res, next) {
  try {
    const { pickup, dropoff, carId } = req.body;
    const [cars, bookings] = await Promise.all([store.read("cars"), store.read("bookings")]);

    if (carId) {
      const car = cars.find((c) => c.id === carId);
      if (!car) return next(new ApiError(404, "Vehicle not found."));
      const available = car.availability !== false && isCarAvailable(carId, pickup, dropoff, bookings);
      return res.json({ success: true, data: { carId, available } });
    }

    const data = cars.map((car) => ({
      carId: car.id,
      available: car.availability !== false && isCarAvailable(car.id, pickup, dropoff, bookings)
    }));

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

module.exports = { checkAvailability };
