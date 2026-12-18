
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuBtn.textContent = nav.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Gallery filters
const filters = document.querySelectorAll(".filter");
const photos = document.querySelectorAll(".photo");

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        photos.forEach(photo => {
            const matches = category === "all" ||
                photo.dataset.category === category;
            photo.classList.toggle("hidden", !matches);
        });
    });
});

// Image lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const closeLightbox = document.getElementById("closeLightbox");

photos.forEach(photo => {
    photo.addEventListener("click", () => {
        const image = photo.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxTitle.textContent = photo.dataset.title;
        lightbox.classList.add("open");
    });
});

function closeViewer() {
    lightbox.classList.remove("open");
    lightboxImage.src = "";
}

closeLightbox.addEventListener("click", closeViewer);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeViewer();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeViewer();
});
