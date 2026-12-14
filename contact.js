document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            if (navLinks.classList.contains("active")) {
                menuToggle.textContent = "✕";
            } else {
                menuToggle.textContent = "☰";
            }

        });

        // Close menu after clicking a link

        const navItems = navLinks.querySelectorAll("a");

        navItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";

            });

        });

    }


    // =====================================
    // 2. CONTACT FORM VALIDATION
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const service = document.getElementById("service").value;
            const message = document.getElementById("message").value.trim();

            // Check empty fields

            if (!fullName || !email || !phone || !service || !message) {

                formMessage.textContent = "Please fill in all required fields.";
                formMessage.style.color = "#ff6b6b";

                return;

            }

            // Check email format

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formMessage.textContent = "Please enter a valid email address.";
                formMessage.style.color = "#ff6b6b";

                return;

            }

            // Check phone number

            const phonePattern = /^[0-9+\-\s()]{7,20}$/;

            if (!phonePattern.test(phone)) {

                formMessage.textContent = "Please enter a valid phone number.";
                formMessage.style.color = "#ff6b6b";

                return;

            }

            // Show frontend demo message

            formMessage.textContent =
                "Thank you! Your form has been validated. Message sending is not connected yet.";

            formMessage.style.color = "#a78bfa";

            console.log("Contact Form Details:", {
                fullName: fullName,
                email: email,
                phone: phone,
                service: service,
                message: message
            });

            contactForm.reset();

        });

    }


    // =====================================
    // 3. FAQ ACCORDION
    // =====================================

    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem = question.closest(".faq-item");

            if (!currentItem) return;

            const currentAnswer = currentItem.querySelector(".faq-answer");

            if (!currentAnswer) return;

            const isOpen = currentItem.classList.contains("active");

            // Close all FAQ items

            document.querySelectorAll(".faq-item").forEach(function (item) {

                item.classList.remove("active");

                const answer = item.querySelector(".faq-answer");
                const button = item.querySelector(".faq-question");

                if (answer) {
                    answer.style.maxHeight = null;
                }

                if (button) {

                    button.setAttribute("aria-expanded", "false");

                    const icon = button.querySelector("span");

                    if (icon) {
                        icon.textContent = "+";
                    }

                }

            });

            // Open selected FAQ

            if (!isOpen) {

                currentItem.classList.add("active");

                currentAnswer.style.maxHeight =
                    currentAnswer.scrollHeight + "px";

                question.setAttribute("aria-expanded", "true");

                const icon = question.querySelector("span");

                if (icon) {
                    icon.textContent = "−";
                }

            }

        });

    });


    // =====================================
    // 4. SMOOTH SCROLLING
    // =====================================

    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 5. AUTOMATIC FOOTER YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 6. PAGE LOADED
    // =====================================

    console.log("ZYNX Contact Page Loaded Successfully!");

});