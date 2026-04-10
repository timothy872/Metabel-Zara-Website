/* =========================================
   PORTFOLIO PAGE JS
========================================= */

function filterSelection(category, event) {

  const cards = document.querySelectorAll(".portfolio-card");
  const buttons = document.querySelectorAll(".filters button");

  // Active button
  buttons.forEach(btn => btn.classList.remove("active"));
  if (event) event.target.classList.add("active");

  // Filter logic
  cards.forEach(card => {
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}