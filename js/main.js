"use strict";

//hämtar från html och lagrar i variabler
const hideArrow = document.getElementById("scroll-arrow");

window.addEventListener("scroll", () => {
    if (window.scrollY > 5) {
        hideArrow.style.display = "none";
    } else {
        hideArrow.style.display = "block";
    }
});