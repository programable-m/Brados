/**
 * Drivus — availability engine.
 * Prevents double-booking by checking real date-range overlap against every
 * non-cancelled booking for a given car. This is the ONLY source of truth
 * for availability — the frontend never decides this on its own.
 */

function rangesOverlap(startA, endA, startB, endB) {
  return new Date(startA) < new Date(endB) && new Date(startB) < new Date(endA);
}

/**
 * @param {string} carId
 * @param {string} pickupISO
 * @param {string} dropoffISO
 * @param {Array} bookings - all bookings (any car)
 * @param {string} [excludeBookingId] - ignore this booking (used when re-checking on update)
 */
function isCarAvailable(carId, pickupISO, dropoffISO, bookings, excludeBookingId) {
  const conflict = bookings.find((b) => {
    if (b.carId !== carId) return false;
    if (excludeBookingId && b.id === excludeBookingId) return false;
    if (b.status === "cancelled") return false;
    return rangesOverlap(pickupISO, dropoffISO, b.pickupDate, b.dropoffDate);
  });
  return !conflict;
}

module.exports = { rangesOverlap, isCarAvailable };
