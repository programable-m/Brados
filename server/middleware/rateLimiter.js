/**
 * Drivus — minimal in-memory rate limiter.
 * Good enough for a single-process deployment; swap for a Redis-backed
 * limiter (e.g. rate-limiter-flexible) if you scale to multiple instances.
 */

function rateLimiter({ windowMs = 60_000, max = 10 } = {}) {
  const hits = new Map(); // ip -> [timestamps]

  return function limit(req, res, next) {
    const ip = req.ip || req.connection?.remoteAddress || "unknown";
    const now = Date.now();
    const windowStart = now - windowMs;

    const timestamps = (hits.get(ip) || []).filter((t) => t > windowStart);
    timestamps.push(now);
    hits.set(ip, timestamps);

    if (timestamps.length > max) {
      res.status(429).json({
        success: false,
        message: "Too many requests. Please try again in a moment."
      });
      return;
    }
    next();
  };
}

module.exports = { rateLimiter };
