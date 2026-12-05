import { initCommon } from "./main.js";

initCommon();

async function loadFeaturedHubs() {
  const featuredContainer = document.getElementById("featured-hubs");
  if (!featuredContainer) return;

  try {
    const response = await fetch("data/hubs.json");
    if (!response.ok) throw new Error("Failed to fetch featured hubs");
    const hubs = await response.json();
    const featured = hubs.slice(0, 3);

    featuredContainer.innerHTML = featured
      .map(
        (hub) => `
        <article class="hub-card">
          <span class="badge">${hub.city}</span>
          <h3>${hub.name}</h3>
          <p><strong>Focus:</strong> ${hub.focus}</p>
          <p>${hub.description}</p>
        </article>
      `
      )
      .join("");
  } catch (error) {
    featuredContainer.innerHTML = `<p>Featured hubs unavailable at the moment.</p>`;
    console.error(error);
  }
}

loadFeaturedHubs();
