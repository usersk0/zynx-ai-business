// =====================================
// ZYNX INDUSTRIES PAGE JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");

            menuToggle.textContent =
                navLinks.classList.contains("active") ? "✕" : "☰";
        });

        // Close menu after clicking a link
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
            });
        });
    }

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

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

    // INDUSTRY CARD INTERACTION
    const industryCards = document.querySelectorAll(".industry-card");

    industryCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.style.transition = "0.3s ease";
        });

    });

    // PLATFORM CARD INTERACTION
    const platformCards = document.querySelectorAll(".platform-card");

    platformCards.forEach(function (card) {

        card.addEventListener("click", function (event) {

            if (event.target.closest("a")) {
                return;
            }

            const link = card.querySelector("a");

            if (link) {
                window.location.href = link.href;
            }

        });

    });

    // BOOK A DEMO BUTTONS
    document.querySelectorAll('a[href="contact.html"]').forEach(function (link) {

        link.addEventListener("click", function () {
            console.log("User is navigating to the Contact page.");
        });

    });

    // CURRENT YEAR IN FOOTER
    const footerText = document.querySelector(".footer-bottom p");

    if (footerText) {
        footerText.textContent =
            "© " + new Date().getFullYear() + " ZYNX. All Rights Reserved.";
    }

    // CONSOLE MESSAGE
    console.log("ZYNX Industries Page Loaded Successfully!");

});