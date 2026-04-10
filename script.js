/* =========================================
   META BEL ZARA — CORE SCRIPT (v2.0)
   Cleaned, Optimized & Enhanced
========================================= */

/* =====================
   LOAD HEADER & FOOTER
===================== */
document.addEventListener("DOMContentLoaded", () => {

  fetch("header.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
    });

  fetch("footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });

});

/* =====================
   PAGE LOADER
===================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "none";
});

/* =====================
   PORTFOLIO FILTER
===================== */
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

/* =====================
   THEME TOGGLE
===================== */
function toggleTheme() {
  document.body.classList.toggle("light-mode");

  localStorage.setItem(
    "theme",
    document.body.classList.contains("light-mode") ? "light" : "dark"
  );
}

/* Load saved theme */
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
});

/* =====================
   MOBILE MENU (FIXED)
===================== */
function toggleMenu() {
  const nav = document.querySelector(".main-nav");
  if (nav) nav.classList.toggle("active");
}

/* =====================
   HEADER SCROLL EFFECT 🔥
===================== */
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 50);
  }
});

/* =====================
   SCROLL REVEAL (IMPROVED)
===================== */
function revealOnScroll() {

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
window.addEventListener("load", revealOnScroll);

/* =====================
   OPTIONAL UX ENHANCEMENTS 🔥
===================== */

/* Close mobile menu when clicking link */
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

/* Smooth scroll for anchor links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let formData = new FormData(this);

  fetch("contact.php", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("formSuccess").style.display = "block";
    document.getElementById("contactForm").reset();
  });
});

window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    let top = el.getBoundingClientRect().top;
    let windowHeight = window.innerHeight;

    if(top < windowHeight - 100){
      el.classList.add("active");
    }
  });
});

document.addEventListener("mousemove", e => {
  document.body.style.background =
    `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, rgba(236,28,55,0.1), #0b0b0b 40%)`;
});

window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".loader").style.opacity = "0";
    setTimeout(() => {
      document.querySelector(".loader").style.display = "none";
    }, 500);
  }, 1200);
});

const scroll = {
  y: 0,
  target: 0
};

function smoothScroll() {
  scroll.target = window.scrollY;
  scroll.y += (scroll.target - scroll.y) * 0.08;

  document.body.style.transform = `translateY(-${scroll.y}px)`;

  requestAnimationFrame(smoothScroll);
}

smoothScroll();

document.querySelectorAll(".magnetic").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;

    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = `translate(0,0)`;
  });
});

window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  document.querySelector(".hero-left").style.transform =
    `translateY(${scrollY * 0.2}px)`;

  document.querySelector(".hero-right").style.transform =
    `translateY(${scrollY * -0.2}px)`;
});

document.querySelectorAll(".reveal-text").forEach(el => {
  let text = el.innerText;
  el.innerHTML = text.split("").map(char =>
    `<span>${char}</span>`
  ).join("");

  let spans = el.querySelectorAll("span");

  spans.forEach((span, i) => {
    setTimeout(() => {
      span.style.opacity = 1;
      span.style.transform = "translateY(0)";
    }, i * 30);
  });
});

/* =====================
   PAGE TRANSITIONS
===================== */

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {

    // Skip anchors or external links
    if (this.href && !this.href.includes("#") && this.target !== "_blank") {
      e.preventDefault();

      document.body.classList.remove("loaded");

      setTimeout(() => {
        window.location = this.href;
      }, 500);
    }

  });
});
