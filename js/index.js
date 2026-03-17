// ── Go To Top Button ──────────────────────────────────────

const goTopBtn = document.getElementById("goTopBtn");

// Show button after scrolling 300px
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    goTopBtn.classList.add("visible");
  } else {
    goTopBtn.classList.remove("visible");
  }
});

// Smooth scroll to top on click
goTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
