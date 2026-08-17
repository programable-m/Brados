class ApiError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

function notFoundHandler(req, res, next) {
  next(new ApiError(404, "Route not found."));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (status >= 500) {
    // Avoid leaking internals to the client; log server-side instead.
    console.error(err);
  }
  res.status(status).json({
    success: false,
    message: status >= 500 ? "Internal server error." : err.message,
    errors: err.errors || undefined
  });
}

module.exports = { ApiError, notFoundHandler, errorHandler };
