// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");

            if (navMenu.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Dark / Light Mode Switch
    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                themeToggle.textContent = "Light Mode";
            } else {
                themeToggle.textContent = "Dark Mode";
            }
        });
    }

    // 3. Contact Form Interactive Confirmation Message
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const nameInput = document.getElementById("customer-name");

    if (contactForm && formStatus && nameInput) {
        contactForm.addEventListener("submit", function () {
            const cleanName = nameInput.value.trim();
            formStatus.textContent = "Thank you, " + cleanName + "! Opening your email app to send your message to Frozen Bottle Nagasandra.";
        });
    }
});
