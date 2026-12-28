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

// Contact form
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Browser popup ki jagah field error dikhao.
form.noValidate = true;

function validateField(input) {
    const value = input.value.trim();
    let message = "";

    if (value === "") {
        const fieldName = input.labels[0].textContent.toLowerCase();
        message = `Please enter your ${fieldName}.`;
    } else if (input === emailInput &&
        (input.validity.typeMismatch || !emailPattern.test(value))) {
        message = "Enter a valid email address, like name@example.com.";
    } else if (input === messageInput && value.length < input.minLength) {
        message = `Enter at least ${input.minLength} characters (${value.length} entered).`;
    }

    const error = document.querySelector(`#${input.id}-error`);
    if (error.textContent !== message) {
        error.textContent = message;
    }
    error.hidden = message === "";
    input.setAttribute("aria-invalid", String(message !== ""));
}

form.addEventListener("input", function (event) {
    if (event.target.getAttribute("aria-invalid") === "true") {
        validateField(event.target);
    }
    formStatus.textContent = "";
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";

    validateField(nameInput);
    validateField(emailInput);
    validateField(messageInput);

    const firstInvalidField = form.querySelector('[aria-invalid="true"]');
    formStatus.classList.toggle("form-status-error", Boolean(firstInvalidField));

    if (firstInvalidField) {
        formStatus.textContent = "Form checked. Please fix the highlighted fields.";
        firstInvalidField.focus();
    } else {
        formStatus.textContent = "Thanks! Your message passed validation. This demo does not send messages.";
    }
});
