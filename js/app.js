const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".nav-link");

// Mobile menu open and close
menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("show");

    const isOpen = navbar.classList.contains("show");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});

// Navigation link click
navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        navbar.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});