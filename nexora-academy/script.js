
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Mobile navigation
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after selecting a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Demo enquiry form
const enquiryForm = document.getElementById("enquiry-form");
const formMessage = document.getElementById("form-message");

enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formMessage.textContent =
        "Thanks! This is a demo form. No enquiry has been sent.";

    enquiryForm.reset();
});
