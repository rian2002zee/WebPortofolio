/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ==========================================
   MOBILE NAVBAR TOGGLE
========================================== */

const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

/* ==========================================
   NAVBAR ACTIVE ON SCROLL
========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

/* ==========================================
   TYPING EFFECT
========================================== */

const text =
"Tech Enthusiast • TKJ Graduate • Future IT Professional";

const typingEl = document.getElementById("typing");

let i = 0;

function typingEffect() {
    if (!typingEl) return;

    if (i < text.length) {
        typingEl.innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 60);
    }
}

typingEffect();

/* ==========================================
   REVEAL ANIMATION (SCROLL)
========================================== */

const revealElements = document.querySelectorAll(
    ".skill-card, .movie-card, .project-card, .gallery-item, .fact-card"
);

function revealOnScroll() {
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

/* run once on load */
revealOnScroll();

/* ==========================================
   CLOSE MENU WHEN CLICK NAV LINK (MOBILE)
========================================== */

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});