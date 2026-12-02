import { places } from "../data/places.mjs";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // 2. Footer Dates
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  const lastModSpan = document.getElementById("last-modified");
  if (lastModSpan) lastModSpan.textContent = document.lastModified;

  // 3. localStorage Last Visit Message
  const visitorBanner = document.getElementById("visitor-message");
  if (visitorBanner) {
    const msPerDay = 86400000;
    const now = Date.now();
    const lastVisit = Number(localStorage.getItem("chamberLastVisit"));

    let message = "";
    if (!lastVisit) {
      message = "Welcome! Let us know if you have any questions.";
    } else {
      const daysBetween = Math.floor((now - lastVisit) / msPerDay);
      if (daysBetween < 1) {
        message = "Back so soon! Awesome!";
      } else if (daysBetween === 1) {
        message = "You last visited 1 day ago.";
      } else {
        message = `You last visited ${daysBetween} days ago.`;
      }
    }

    visitorBanner.innerHTML = `<p>${message}</p>`;
    localStorage.setItem("chamberLastVisit", String(now));
  }

  // 4. Render 8 Cards with Named Grid Areas
  const grid = document.getElementById("discover-grid");
  const modal = document.getElementById("place-modal");
  const modalBody = document.getElementById("place-modal-body");
  const closeBtn = document.getElementById("close-place-modal");

  if (grid) {
    grid.innerHTML = places
      .map(
        (place, index) => `
        <article class="discover-card area-${index + 1}">
          <h2>${place.name}</h2>
          <figure>
            <img src="${place.image}" alt="${place.name}" width="300" height="200" loading="lazy">
          </figure>
          <address>${place.address}</address>
          <p>${place.description}</p>
          <button type="button" class="modal-btn" data-index="${index}">Learn More</button>
        </article>
      `
      )
      .join("");

    grid.addEventListener("click", (e) => {
      const idx = e.target.getAttribute("data-index");
      if (idx !== null && modal && modalBody) {
        const item = places[Number(idx)];
        modalBody.innerHTML = `
          <h3>${item.name}</h3>
          <p><strong>Address:</strong> ${item.address}</p>
          <p>${item.description}</p>
        `;
        modal.showModal();
      }
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }
});
