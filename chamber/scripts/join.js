document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // 2. Footer Year & Last Modified Date
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const lastModSpan = document.getElementById("last-modified");
  if (lastModSpan) {
    lastModSpan.textContent = document.lastModified;
  }

  // 3. Set current date and time in the hidden timestamp input
  const timestampField = document.getElementById("timestamp");
  if (timestampField) {
    timestampField.value = new Date().toLocaleString();
  }

  // 4. Modal functionality
  const openButtons = document.querySelectorAll(".modal-btn");
  const closeButtons = document.querySelectorAll(".close-modal");

  openButtons.forEach(button => {
    button.addEventListener("click", () => {
      const modalId = button.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) modal.showModal();
    });
  });

  closeButtons.forEach(button => {
    button.addEventListener("click", () => {
      const modal = button.closest("dialog");
      if (modal) modal.close();
    });
  });

  // Close modal when clicking outside the dialog box
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  });
});
