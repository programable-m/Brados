/**
 * Drivus — pricing engine.
 * The server ALWAYS recomputes price from car.pricePerDay × rental days.
 * A client-submitted totalPrice is never trusted or persisted as-is.
 */

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Rental days are counted as whole calendar days, rounded up, with a
 * minimum of 1 day. E.g. 26h → 2 days, exactly 48h → 2 days, 49h → 3 days.
 */
function rentalDays(pickupISO, dropoffISO) {
  const pickup = new Date(pickupISO);
  const dropoff = new Date(dropoffISO);
  const diffMs = dropoff.getTime() - pickup.getTime();
  return Math.max(1, Math.ceil(diffMs / MS_PER_DAY));
}

function calculatePrice(car, pickupISO, dropoffISO, extras) {
  const days = rentalDays(pickupISO, dropoffISO);
  const dailyRate = car.pricePerDay;
  const subtotal = dailyRate * days;
  const extrasTotal = Array.isArray(extras)
    ? extras.reduce((sum, e) => sum + (Number(e.price) || 0), 0)
    : 0;
  const total = subtotal + extrasTotal;

  return {
    currency: car.currency || "MAD",
    dailyRate,
    days,
    subtotal,
    extras: extrasTotal,
    total
  };
}

module.exports = { rentalDays, calculatePrice };
