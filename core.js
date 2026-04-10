function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // SAFE PAGE LOAD
    // =========================
    document.body.classList.add("loaded");

    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.pointerEvents = "none";

            setTimeout(() => {
                loader.style.display = "none";
            }, 400);
        }, 500);
    }

    // =========================
    // REVEAL ON SCROLL (SAFE)
    // =========================
    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;

        reveals.forEach(el => {
            const top = el.getBoundingClientRect().top;

            if (top < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);

    // Run once
    revealOnScroll();

    // =========================
    // MOBILE MENU
    // =========================
    window.toggleMenu = function () {
        const nav = document.getElementById("navMenu");
        if (nav) nav.classList.toggle("active");
    };

});

/* HERO PARALLAX */
window.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    const video = document.querySelector(".hero-right video");

    if (video) {
        video.style.transform = `scale(1.2) translate(${x}px, ${y}px)`;
    }

});

/* =========================
   ELITE MOUSE PARALLAX
========================= */

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);

    const video = document.querySelector(".hero-right video");

    if (left) {
        left.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    }

    if (video) {
        video.style.transform = `scale(1.2) translate(${x * -15}px, ${y * -10}px)`;
    }

});

gsap.registerPlugin(ScrollTrigger);

// Smooth fade-in for sections
gsap.utils.toArray(".reveal").forEach(section => {
    gsap.fromTo(section,
        {
            opacity: 0,
            y: 60
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: section,
                start: "top 85%"
            }
        }
    );
});

function toggleMenu() {
    const nav = document.getElementById("mainNav");
    const toggle = document.querySelector(".menu-toggle");

    nav.classList.toggle("active");
    toggle.classList.toggle("active");
}