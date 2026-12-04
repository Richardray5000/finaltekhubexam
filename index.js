const ham = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav_links");
const headerBtn = document.querySelector(".header_btn");

navLinks.append(headerBtn);

ham.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
