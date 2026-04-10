/* ==========================
   LOADER JS
========================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if(!loader) return;

  loader.style.transition = "opacity 0.5s ease";
  loader.style.opacity = "0";

  setTimeout(() => {
    loader.style.display = "none";

    // Trigger reveal animations after loader
    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach(el => el.classList.add("active"));

    // Animate hero text spans
    document.querySelectorAll(".reveal-text").forEach(el => {
      if(el.dataset.animated) return;
      el.dataset.animated = true;

      const text = el.innerText;
      el.innerHTML = text.split("").map(c=>`<span>${c}</span>`).join("");

      el.querySelectorAll("span").forEach((span,i)=>{
        setTimeout(()=>{
          span.style.opacity=1;
          span.style.transform="translateY(0)";
        },i*30);
      });
    });

  },500);
});