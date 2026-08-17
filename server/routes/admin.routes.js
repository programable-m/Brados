const express = require("express");
const { requireAdmin } = require("../middleware/auth");
const {
  listBookings, updateBookingStatus, createCar, updateCar, deleteCar
} = require("../controllers/adminController");

const router = express.Router();

router.use(requireAdmin);

router.get("/bookings", listBookings);
router.patch("/bookings/:id", updateBookingStatus);

router.post("/cars", createCar);
router.patch("/cars/:id", updateCar);
router.delete("/cars/:id", deleteCar);

module.exports = router;
