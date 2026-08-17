/**
 * Drivus — Vehicle details page (vehicle.html?id=...)
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);

  function t(key) { return window.DrivusI18n ? window.DrivusI18n.t(key) : key; }

  async function init() {
    const root = document.querySelector("[data-vehicle-page]");
    if (!root) return;

    const id = new URLSearchParams(location.search).get("id");
    const notFoundEl = root.querySelector("[data-vehicle-notfound]");
    const contentEl = root.querySelector("[data-vehicle-content]");
    const loadingEl = root.querySelector("[data-vehicle-loading]");

    if (!id) return showNotFound();

    try {
      const res = await window.DrivusAPI.getCar(id);
      const car = res.data || res;
      render(car);
    } catch (err) {
      showNotFound();
    }

    function showNotFound() {
      if (loadingEl) loadingEl.style.display = "none";
      if (contentEl) contentEl.style.display = "none";
      if (notFoundEl) notFoundEl.style.display = "block";
    }

    function render(car) {
      if (loadingEl) loadingEl.style.display = "none";
      if (contentEl) contentEl.style.display = "";

      document.title = `${car.brand} ${car.model} — Drivus`;

      const images = (car.images && car.images.length ? car.images : [car.image]).filter(Boolean);
      const mainImg = contentEl.querySelector("[data-gallery-main] img");
      const thumbsWrap = contentEl.querySelector("[data-gallery-thumbs]");
      if (mainImg) { mainImg.src = images[0]; mainImg.alt = `${car.brand} ${car.model}`; }
      if (thumbsWrap) {
        thumbsWrap.innerHTML = "";
        images.forEach((src, i) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "gallery-thumb" + (i === 0 ? " is-active" : "");
          btn.innerHTML = `<img src="${src}" alt="${car.brand} ${car.model} ${i + 1}">`;
          btn.addEventListener("click", () => {
            mainImg.src = src;
            thumbsWrap.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
          });
          thumbsWrap.appendChild(btn);
        });
      }

      setText("[data-v-tag]", car.category);
      setText("[data-v-title]", `${car.brand} ${car.model}`);
      setText("[data-v-price]", car.pricePerDay);
      setText("[data-v-currency]", car.currency || "MAD");
      setText("[data-v-desc]", car.description || "");

      const specGrid = contentEl.querySelector("[data-spec-grid]");
      if (specGrid) {
        const specs = [
          [t("vehicle.year"), car.year],
          [t("fleet.seats"), car.seats],
          [t("vehicle.doors"), car.doors],
          [t("vehicle.transmission"), car.transmission ? t("fleet." + car.transmission.toLowerCase()) : "—"],
          [t("vehicle.fuel"), car.fuel ? t("fleet." + car.fuel.toLowerCase()) : "—"],
          [t("vehicle.luggage"), car.luggage != null ? car.luggage : "—"],
          [t("vehicle.ac"), car.airConditioning ? t("vehicle.yes") : t("vehicle.no")]
        ];
        specGrid.innerHTML = specs.map(([label, value]) => `
          <div class="spec-item"><span class="label">${label}</span><span class="value">${value != null ? value : "—"}</span></div>
        `).join("");
      }

      const pillsWrap = contentEl.querySelector("[data-feature-pills]");
      if (pillsWrap) {
        pillsWrap.innerHTML = (car.features || []).map((f) => `<span class="feature-pill">${f}</span>`).join("");
      }

      const bookLink = contentEl.querySelector("[data-book-link]");
      if (bookLink) bookLink.href = `contact.html?carId=${encodeURIComponent(car.id)}`;

      if (car.available === false) {
        const banner = document.createElement("p");
        banner.className = "form-banner is-visible is-error";
        banner.textContent = t("fleet.unavailable");
        contentEl.querySelector(".vehicle-panel")?.prepend(banner);
      }
    }

    function setText(selector, value) {
      const el = contentEl.querySelector(selector);
      if (el) el.textContent = value != null ? value : "";
    }
  }
})();
