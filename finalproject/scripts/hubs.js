import { initCommon } from "./main.js";

initCommon();

const container = document.getElementById("hubs-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("hub-modal");
const modalContent = document.getElementById("modal-content");
const closeModalBtn = document.getElementById("close-modal");

let allHubs = [];
let favorites = JSON.parse(localStorage.getItem("savedHubs")) || [];

async function fetchHubs() {
  try {
    const response = await fetch("data/hubs.json");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    allHubs = await response.json();
    renderHubs(allHubs);
  } catch (error) {
    if (container) {
      container.innerHTML = `<p>Unable to load tech hubs right now. Please try again later.</p>`;
    }
    console.error("Error fetching hubs:", error);
  }
}

function renderHubs(hubsList) {
  if (!container) return;

  container.innerHTML = hubsList
    .map((hub) => {
      const isSaved = favorites.includes(hub.id);
      return `
        <article class="hub-card">
          <span class="badge">${hub.category} • ${hub.city}</span>
          <h3>${hub.name}</h3>
          <p><strong>Focus:</strong> ${hub.focus}</p>
          <p><strong>Access:</strong> ${hub.fee}</p>
          <p><strong>Location:</strong> ${hub.address}</p>
          <button type="button" class="details-btn" data-id="${hub.id}">Details</button>
          <button type="button" class="fav-btn ${isSaved ? "saved" : ""}" data-fav="${hub.id}">
            ${isSaved ? "★ Saved" : "☆ Save"}
          </button>
        </article>
      `;
    })
    .join("");
}

if (container) {
  container.addEventListener("click", (event) => {
    const detailsId = event.target.getAttribute("data-id");
    const favId = event.target.getAttribute("data-fav");

    if (detailsId) {
      const selectedHub = allHubs.find((h) => h.id === Number(detailsId));
      if (selectedHub && modal && modalContent) {
        modalContent.innerHTML = `
          <h3 id="modal-title">${selectedHub.name}</h3>
          <p><strong>City:</strong> ${selectedHub.city}</p>
          <p><strong>Category:</strong> ${selectedHub.category}</p>
          <p><strong>Focus Area:</strong> ${selectedHub.focus}</p>
          <p><strong>Membership / Fee:</strong> ${selectedHub.fee}</p>
          <p><strong>Address:</strong> ${selectedHub.address}</p>
          <p>${selectedHub.description}</p>
        `;
        modal.showModal();
      }
    }

    if (favId) {
      const idNum = Number(favId);
      if (favorites.includes(idNum)) {
        favorites = favorites.filter((id) => id !== idNum);
      } else {
        favorites.push(idNum);
      }
      localStorage.setItem("savedHubs", JSON.stringify(favorites));
      const activeCategory = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
      applyFilter(activeCategory);
    }
  });
}

function applyFilter(category) {
  if (category === "all") {
    renderHubs(allHubs);
  } else if (category === "saved") {
    renderHubs(allHubs.filter((hub) => favorites.includes(hub.id)));
  } else {
    renderHubs(allHubs.filter((hub) => hub.category === category));
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter(btn.dataset.filter);
  });
});

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
}

fetchHubs();
