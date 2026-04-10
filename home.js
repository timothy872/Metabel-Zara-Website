/* =====================
   PAGE INIT (CRITICAL FIX)
===================== */

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");

  // Hide loader safely
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 400);
  }

  initReveal();
});

/* =====================
   REVEAL SYSTEM (FIXED)
===================== */

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    elements.forEach(el => {
      const top = el.getBoundingClientRect().top;

      if (top < triggerBottom) {
        el.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // run on load
}

/* =====================
   HERO PARALLAX (SAFE)
===================== */

window.addEventListener("scroll", () => {
  const left = document.querySelector(".hero-left");
  const right = document.querySelector(".hero-right");

  if (left) left.style.transform = `translateY(${window.scrollY * 0.2}px)`;
  if (right) right.style.transform = `translateY(${window.scrollY * -0.2}px)`;
});