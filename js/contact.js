/**
 * Drivus — Contact form
 * Validates client-side, then submits to the real POST /api/contact endpoint.
 * No fake "message sent" confirmation is shown unless the server accepted it.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;
    init(form);
  });

  function t(key) { return window.DrivusI18n ? window.DrivusI18n.t(key) : key; }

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

  function showBanner(form, type, title, message) {
    let banner = form.querySelector(".form-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "form-banner";
      banner.setAttribute("role", "status");
      form.prepend(banner);
    }
    banner.className = "form-banner is-visible is-" + type;
    banner.innerHTML = `<strong>${title}</strong><br>${message}`;
  }

  function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isValidPhone(v) { return /^[0-9+()\s-]{7,20}$/.test(v); }

  function validate(form) {
    let valid = true;
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const phone = form.querySelector('[name="phone"]');
    const message = form.querySelector('[name="message"]');

    if (!name.value.trim() || name.value.trim().length < 2) {
      setFieldError(name, t("contact.errors.name")); valid = false;
    } else setFieldError(name, "");

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email, t("contact.errors.email")); valid = false;
    } else setFieldError(email, "");

    if (phone.value.trim() && !isValidPhone(phone.value.trim())) {
      setFieldError(phone, t("contact.errors.phone")); valid = false;
    } else setFieldError(phone, "");

    if (!message.value.trim() || message.value.trim().length < 10) {
      setFieldError(message, t("contact.errors.message")); valid = false;
    } else setFieldError(message, "");

    return valid;
  }

  function init(form) {
    const params = new URLSearchParams(location.search);
    const carId = params.get("carId");
    if (carId) {
      const msg = form.querySelector('[name="message"]');
      if (msg && !msg.value) {
        msg.value = `Hi, I'd like to know more about the vehicle "${carId}" and check availability for my dates.`;
      }
    }

    form.querySelectorAll("input, textarea").forEach((el) => {
      el.addEventListener("blur", () => validate(form));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate(form)) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t("contact.sending"); }

      try {
        await window.DrivusAPI.sendContact({
          name: form.name.value.trim(),
          email: form.email.value.trim(),
          phone: form.phone.value.trim(),
          message: form.message.value.trim(),
          carId: carId || undefined
        });
        showBanner(form, "success", t("contact.successTitle"), t("contact.success"));
        window.DrivusToast && window.DrivusToast("success", t("contact.successTitle"), t("contact.success"));
        form.reset();
      } catch (err) {
        showBanner(form, "error", t("contact.errorTitle"), t("contact.error"));
        window.DrivusToast && window.DrivusToast("error", t("contact.errorTitle"), t("contact.error"));
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalLabel; }
      }
    });
  }
})();
