// Mobile menu
const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");
menuButton.hidden = false;

function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
});

document.addEventListener("click", function (event) {
    if (!menuButton.contains(event.target)) {
        closeMenu();
    }
});

navbar.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
    }
});

window.matchMedia("(max-width: 599px)").addEventListener("change", closeMenu);

// Theme load aur save
const themeButton = document.querySelector(".theme-toggle");
themeButton.hidden = false;

try {
    if (localStorage.getItem("portfolio-theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.setAttribute("aria-pressed", "true");
    }
} catch {
    // Storage blocked ho to light mode rahega.
}

themeButton.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode");
    themeButton.setAttribute("aria-pressed", String(isDark));

    try {
        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch {
        // Theme abhi bhi change hoga.
    }
});
