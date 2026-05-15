const menuIcon = document.querySelector("#menu");
const navLinks = document.querySelector(".link");
const modeBtn = document.querySelector("#mode");
const contactContainer = document.querySelector(".contactcontainer");
const contactForm = document.querySelector(".contactform form");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuIcon.classList.toggle("fa-xmark");
});

modeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.classList.toggle("dark-mode");
    modeBtn.innerText = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
});
contactForm.addEventListener("submit", () => {
    alert("Redirecting you to form confirmation...");
});