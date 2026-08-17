/**
 * Drivus API client
 * Single source of truth for talking to the backend.
 * Change API_BASE (or window.DRIVUS_API_BASE before this script loads)
 * to point the static frontend at your deployed backend.
 */
(function (window) {
  "use strict";

  const API_BASE =
    window.DRIVUS_API_BASE ||
    (location.hostname === "localhost" || location.hostname === "127.0.0.1"
      ? "http://localhost:4000/api"
      : "/api");

  async function request(path, options) {
    const opts = options || {};
    const res = await fetch(API_BASE + path, {
      method: opts.method || "GET",
      headers: Object.assign(
        { "Content-Type": "application/json" },
        opts.token ? { Authorization: "Bearer " + opts.token } : {}
      ),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });

    let data = null;
    try { data = await res.json(); } catch (e) { /* empty body */ }

    if (!res.ok) {
      const err = new Error((data && data.message) || "Request failed");
      err.status = res.status;
      err.errors = data && data.errors;
      throw err;
    }
    return data;
  }

  window.DrivusAPI = {
    base: API_BASE,

    getCars(params) {
      const qs = params ? "?" + new URLSearchParams(params).toString() : "";
      return request("/cars" + qs);
    },
    getCar(id) {
      return request("/cars/" + encodeURIComponent(id));
    },
    checkAvailability(payload) {
      return request("/availability", { method: "POST", body: payload });
    },
    createBooking(payload) {
      return request("/bookings", { method: "POST", body: payload });
    },
    getBooking(id) {
      return request("/bookings/" + encodeURIComponent(id));
    },
    sendContact(payload) {
      return request("/contact", { method: "POST", body: payload });
    }
  };
})(window);
