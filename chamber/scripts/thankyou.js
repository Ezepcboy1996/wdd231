document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const resultsContainer = document.getElementById("results");

  if (resultsContainer) {
    resultsContainer.innerHTML = `
      <p><strong>First Name:</strong> ${params.get("firstName") || "N/A"}</p>
      <p><strong>Last Name:</strong> ${params.get("lastName") || "N/A"}</p>
      <p><strong>Email:</strong> ${params.get("email") || "N/A"}</p>
      <p><strong>Mobile Phone:</strong> ${params.get("phone") || "N/A"}</p>
      <p><strong>Business / Organization:</strong> ${params.get("organization") || "N/A"}</p>
      <p><strong>Application Date & Time:</strong> ${params.get("timestamp") || "N/A"}</p>
    `;
  }
});
