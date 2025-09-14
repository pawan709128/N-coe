// js/include.js
document.addEventListener("DOMContentLoaded", async () => {
  // Load header
  const header = document.getElementById("site-header");
  if (header) {
    const res = await fetch("/includes/header.html");
    header.innerHTML = await res.text();
  }

  // Load footer (optional, same way)
  const footer = document.getElementById("site-footer");
  if (footer) {
    const res = await fetch("/includes/footer.html");
    footer.innerHTML = await res.text();
  }

  // Highlight active nav link
  const path = window.location.pathname;
  document.querySelectorAll("#site-header .nav-link, #site-header .dropdown-item")
    .forEach(link => {
      if (link.getAttribute("href") === path) {
        link.classList.add("active");
      }
    });
});
