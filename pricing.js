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
    // 2. MONTHLY / YEARLY BILLING TOGGLE
    // =====================================

    const billingToggle = document.getElementById("billingToggle");

    const monthlyLabel = document.getElementById("monthlyLabel");
    const yearlyLabel = document.getElementById("yearlyLabel");

    const prices = document.querySelectorAll(
        ".price[data-monthly][data-yearly]"
    );

    const billingNotes = document.querySelectorAll(".billing-note");

    function updatePricing() {

        if (!billingToggle) return;

        const isYearly = billingToggle.checked;

        // Update prices

        prices.forEach(function (price) {

            if (isYearly) {
                price.textContent = price.dataset.yearly;
            } else {
                price.textContent = price.dataset.monthly;
            }

        });

        // Update billing notes

        billingNotes.forEach(function (note) {

            if (isYearly) {
                note.textContent = "Billed annually";
            } else {
                note.textContent = "Billed monthly";
            }

        });

        // Update active labels

        if (monthlyLabel && yearlyLabel) {

            monthlyLabel.classList.toggle("active", !isYearly);
            yearlyLabel.classList.toggle("active", isYearly);

        }

    }

    if (billingToggle) {

        billingToggle.addEventListener("change", updatePricing);

        updatePricing();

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

            // Close all FAQ items first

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

            // Open selected FAQ item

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
    // 6. PRICING PAGE LOADED
    // =====================================

    console.log("ZYNX Pricing Page Loaded Successfully!");

});