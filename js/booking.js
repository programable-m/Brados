/**
 * Drivus — Booking widget (search form on the homepage / fleet page)
 * Client-side validation is a UX convenience only. The real, authoritative
 * availability check and price calculation always happen server-side
 * (see server/controllers/availabilityController.js and bookingsController.js).
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");
    if (!form) return;
    initBookingForm(form);
  });

  function t(key) {
    return window.DrivusI18n ? window.DrivusI18n.t(key) : key;
  }

  function setFieldError(field, message) {
    const wrap = field.closest(".field");
    if (!wrap) return;
    wrap.classList.toggle("has-error", Boolean(message));
    let err = wrap.querySelector(".field-error");
    if (!err) {
      err = document.createElement("span");
      err.className = "field-error";
      err.setAttribute("role", "alert");
      wrap.appendChild(err);
    }
    err.textContent = message || "";
  }

  function showBanner(form, type, message) {
    let banner = form.querySelector(".form-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "form-banner";
      banner.setAttribute("role", "status");
      form.prepend(banner);
    }
    banner.className = "form-banner is-visible is-" + type;
    banner.textContent = message;
  }

  function hideBanner(form) {
    const banner = form.querySelector(".form-banner");
    if (banner) banner.classList.remove("is-visible");
  }

  function validate(form) {
    const pickup = form.querySelector('[name="pickup"]');
    const dropoff = form.querySelector('[name="dropoff"]');
    const from = form.querySelector('[name="from"]');
    const to = form.querySelector('[name="to"]');
    let valid = true;

    [from, to].forEach((el) => {
      if (el && !el.value.trim()) {
        setFieldError(el, t("booking.errors.required"));
        valid = false;
      } else if (el) {
        setFieldError(el, "");
      }
    });

    const now = new Date();
    const pickupDate = pickup && pickup.value ? new Date(pickup.value) : null;
    const dropoffDate = dropoff && dropoff.value ? new Date(dropoff.value) : null;

    if (!pickup || !pickup.value || isNaN(pickupDate)) {
      pickup && setFieldError(pickup, t("booking.errors.invalidPickup"));
      valid = false;
    } else if (pickupDate < now) {
      setFieldError(pickup, t("booking.errors.pastDate"));
      valid = false;
    } else {
      setFieldError(pickup, "");
    }

    if (!dropoff || !dropoff.value || isNaN(dropoffDate)) {
      dropoff && setFieldError(dropoff, t("booking.errors.invalidDropoff"));
      valid = false;
    } else {
      setFieldError(dropoff, "");
    }

    if (pickupDate && dropoffDate && !isNaN(pickupDate) && !isNaN(dropoffDate)) {
      const diffHours = (dropoffDate - pickupDate) / 36e5;
      if (diffHours <= 0) {
        setFieldError(dropoff, t("booking.errors.dropoffBeforePickup"));
        valid = false;
      } else if (diffHours < 24) {
        setFieldError(dropoff, t("booking.errors.minDuration"));
        valid = false;
      }
    }

    return valid;
  }

  function initBookingForm(form) {
    // Sensible defaults: pick-up now + 2h, drop-off +3 days
    const pickup = form.querySelector('[name="pickup"]');
    const dropoff = form.querySelector('[name="dropoff"]');
    if (pickup && !pickup.value) pickup.value = toLocalInput(addHours(new Date(), 2));
    if (dropoff && !dropoff.value) dropoff.value = toLocalInput(addHours(new Date(), 24 * 3 + 2));

    form.querySelectorAll("input").forEach((el) => {
      el.addEventListener("blur", () => validate(form));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      hideBanner(form);
      if (!validate(form)) {
        showBanner(form, "error", t("booking.errors.generic"));
        return;
      }

      const params = {
        from: form.from.value.trim(),
        to: form.to.value.trim(),
        pickup: form.pickup.value,
        dropoff: form.dropoff.value
      };

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t("booking.submitting");
      }

      try {
        // Best-effort ping to the API so a fully offline backend doesn't block
        // navigation to the fleet page, where the same dates are re-validated
        // server-side against each vehicle before booking is possible.
        if (window.DrivusAPI) {
          await window.DrivusAPI.checkAvailability(params).catch(() => null);
        }
        const qs = new URLSearchParams(params).toString();
        window.location.href = "inventory.html?" + qs;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }

  function addHours(date, hours) {
    return new Date(date.getTime() + hours * 36e5);
  }
  function toLocalInput(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
})();
