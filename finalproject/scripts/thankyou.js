import { initCommon } from "./main.js";

initCommon();

const results = document.getElementById("results");
if (results) {
  const params = new URLSearchParams(window.location.search);
  results.innerHTML = `
    <p><strong>Full Name:</strong> ${params.get("fullName") || "N/A"}</p>
    <p><strong>Email:</strong> ${params.get("email") || "N/A"}</p>
    <p><strong>City / LGA:</strong> ${params.get("city") || "N/A"}</p>
    <p><strong>Role / Track:</strong> ${params.get("track") || "N/A"}</p>
    <p><strong>Organization / Startup:</strong> ${params.get("organization") || "N/A"}</p>
  `;
}
