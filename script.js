const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.color = "#ff7eb3"; 
  });

  link.addEventListener("mouseleave", () => {
    link.style.color = "#fff"; 
  });
});


const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("active");
});
