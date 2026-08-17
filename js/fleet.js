/**
 * Drivus — Fleet rendering (used on index.html preview grid and inventory.html)
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-fleet-grid]").forEach(initFleetGrid);
  });

  function t(key) { return window.DrivusI18n ? window.DrivusI18n.t(key) : key; }

  function skeletonCard() {
    const el = document.createElement("div");
    el.className = "car-skeleton";
    el.innerHTML = '<div class="car-media"></div><div class="sk-line" style="width:60%"></div><div class="sk-line" style="width:85%"></div><div class="sk-line" style="width:40%"></div>';
    return el;
  }

  function specLabel(car) {
    const parts = [
      car.seats ? car.seats + " " + t("fleet.seats") : null,
      car.transmission ? t("fleet." + car.transmission.toLowerCase()) : null,
      car.fuel ? t("fleet." + car.fuel.toLowerCase()) : null
    ].filter(Boolean);
    return parts;
  }

  function renderCard(car, opts) {
    const article = document.createElement("article");
    article.className = "car-card";
    const image = (car.images && car.images[0]) || car.image || "assets/images/placeholder-car.jpg";
    const specs = specLabel(car);
    const availBadge = car.available === false
      ? `<span class="car-badge is-unavailable">${t("fleet.unavailable")}</span>`
      : (opts && opts.showAvailability ? `<span class="car-badge is-available">${t("fleet.available")}</span>` : "");

    article.innerHTML = `
      <a href="vehicle.html?id=${encodeURIComponent(car.id)}" aria-label="${car.brand} ${car.model}">
        <div class="car-media">
          <img src="${image}" alt="${car.brand} ${car.model}" loading="lazy">
          ${availBadge}
        </div>
      </a>
      <div class="car-body">
        <div class="car-top">
          <span class="tag">${escapeHtml(car.category || "")}</span>
          <span class="price">${car.pricePerDay} <small>${car.currency || "MAD"} ${t("fleet.perDay")}</small></span>
        </div>
        <h3><a href="vehicle.html?id=${encodeURIComponent(car.id)}">${escapeHtml(car.brand)} ${escapeHtml(car.model)}</a></h3>
        <div class="specs">${specs.map((s) => `<span>${s}</span>`).join("")}</div>
        <div class="car-actions">
          <a class="btn btn-outline btn-sm" href="vehicle.html?id=${encodeURIComponent(car.id)}">${t("fleet.viewVehicle")}</a>
          <a class="btn btn-gold btn-sm" href="vehicle.html?id=${encodeURIComponent(car.id)}#book">${t("fleet.bookNow")}</a>
        </div>
      </div>`;
    return article;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }

  async function initFleetGrid(grid) {
    const limit = grid.getAttribute("data-limit");
    const showAvailability = grid.hasAttribute("data-show-availability");
    const params = new URLSearchParams(location.search);
    const filterBar = document.querySelector("[data-fleet-filters]");
    let cars = [];
    let activeCategory = "all";

    function draw() {
      grid.innerHTML = "";
      let list = cars;
      if (activeCategory !== "all") {
        list = list.filter((c) => (c.category || "").toLowerCase().replace(/\s+/g, "") === activeCategory);
      }
      if (limit) list = list.slice(0, Number(limit));

      if (list.length === 0) {
        const empty = document.createElement("div");
        empty.className = "fleet-state";
        empty.textContent = t("fleet.empty");
        grid.appendChild(empty);
        return;
      }
      list.forEach((car) => grid.appendChild(renderCard(car, { showAvailability })));
    }

    // Loading state
    grid.innerHTML = "";
    for (let i = 0; i < (limit ? Number(limit) : 6); i++) grid.appendChild(skeletonCard());

    try {
      const query = {};
      if (params.get("pickup")) query.pickup = params.get("pickup");
      if (params.get("dropoff")) query.dropoff = params.get("dropoff");
      const res = await window.DrivusAPI.getCars(query);
      cars = res.data || res || [];
      draw();
    } catch (err) {
      grid.innerHTML = "";
      const errorState = document.createElement("div");
      errorState.className = "fleet-state is-error";
      errorState.textContent = t("fleet.error");
      grid.appendChild(errorState);
      return;
    }

    if (filterBar) {
      filterBar.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          filterBar.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
          chip.classList.add("is-active");
          activeCategory = chip.getAttribute("data-filter");
          draw();
        });
      });
    }

    document.addEventListener("drivus:langchange", draw);
  }
})();
