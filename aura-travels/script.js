
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu after navigation
document.querySelectorAll("#navLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Travel enquiry form demonstration
const travelForm = document.getElementById("travelForm");
const formMessage = document.getElementById("formMessage");

travelForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("travellerName").value.trim();
    const destination = document.getElementById("destination").value.trim();

    formMessage.textContent =
        `Thank you, ${name}! Your enquiry about ${destination} has been recorded for this demo.`;

    travelForm.reset();
});
