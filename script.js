// ==========================================
// Nandhini J Portfolio - JavaScript
// ==========================================

// Select elements
const header = document.querySelector(".site-header");
const progress = document.querySelector(".progress");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// ==========================================
// Scroll Progress + Header Effect
// ==========================================

function updateScrollUI() {
    const scrollTop = window.scrollY;
    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    // Calculate scroll percentage
    const scrollPercentage =
        pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    // Update progress bar
    if (progress) {
        progress.style.width = `${scrollPercentage}%`;
    }

    // Add background/border effect to header
    if (header) {
        header.classList.toggle("scrolled", scrollTop > 20);
    }
}

window.addEventListener("scroll", updateScrollUI, {
    passive: true
});

updateScrollUI();


// ==========================================
// Mobile Navigation Menu
// ==========================================

if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );
    });

    // Close mobile menu when a navigation link is clicked
    document.querySelectorAll(".nav a").forEach((link) => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        });

    });
}


// ==========================================
// Scroll Reveal Animation
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                // Stop observing after animation
                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.12
    }
);


// Observe every reveal element
revealElements.forEach((element) => {
    observer.observe(element);
});


// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// ==========================================
// Current Year in Footer
// ==========================================

const footerYear = document.querySelector("footer");

if (footerYear) {

    const currentYear = new Date().getFullYear();

    // Replace 2026 with the current year if needed
    footerYear.innerHTML =
        footerYear.innerHTML.replace(
            /©\s*\d{4}/,
            `© ${currentYear}`
        );
}