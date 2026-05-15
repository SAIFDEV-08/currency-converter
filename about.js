const menuIcon = document.querySelector("#menu");
const navLinks = document.querySelector(".link");
const modeBtn = document.querySelector("#mode");

menuIcon.addEventListener("click", () => {
navLinks.classList.toggle("active");
container.classList.toggle("move");
menuIcon.classList.toggle("fa-xmark");
});
modeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.classList.toggle("dark-mode");
    modeBtn.innerText = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
});