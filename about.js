/* =====================
   ABOUT PAGE JS
===================== */
/*function revealOnScroll() {

  const elements = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 120) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll); */


/* =====================
   MOBILE MENU
===================== */
function toggleMenu() {
  const nav = document.querySelector(".main-nav");
  if (nav) nav.classList.toggle("active");
}

/* Close mobile menu when clicking outside */
document.addEventListener("click", (e) => {
  const nav = document.querySelector(".main-nav");

  if (
    nav &&
    nav.classList.contains("active") &&
    !nav.contains(e.target) &&
    !e.target.classList.contains("hamburger")
  ) {
    nav.classList.remove("active");
  }
});

