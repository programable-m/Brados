const store = require("../utils/store");
const { isCarAvailable } = require("../utils/availability");
const { ApiError } = require("../middleware/errorHandler");

async function listCars(req, res, next) {
  try {
    const cars = await store.read("cars");
    const { category, pickup, dropoff } = req.query;

    let bookings = [];
    if (pickup && dropoff) {
      bookings = await store.read("bookings");
    }

    let result = cars.map((car) => {
      if (pickup && dropoff) {
        const available = car.availability !== false && isCarAvailable(car.id, pickup, dropoff, bookings);
        return { ...car, available };
      }
      return { ...car, available: car.availability !== false };
    });

    if (category && category !== "all") {
      result = result.filter((c) => c.category.toLowerCase().replace(/\s+/g, "") === category.toLowerCase());
    }

    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function getCar(req, res, next) {
  try {
    const cars = await store.read("cars");
    const car = cars.find((c) => c.id === req.params.id);
    if (!car) return next(new ApiError(404, "Vehicle not found."));

    const { pickup, dropoff } = req.query;
    let available = car.availability !== false;
    if (pickup && dropoff) {
      const bookings = await store.read("bookings");
      available = available && isCarAvailable(car.id, pickup, dropoff, bookings);
    }

    res.json({ success: true, data: { ...car, available } });
  } catch (err) {
    next(err);
  }
}

module.exports = { listCars, getCar };
