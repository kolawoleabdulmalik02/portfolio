
const themes = ["theme-1", "theme-2"];
let currentThemeIndex = 0;

const colorBtn = document.getElementById("colorBtn");
colorBtn.addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  document.body.setAttribute("data-theme", themes[currentThemeIndex]);
});


const hamburger = document.getElementById("hamburger");
const hamburgerIcon = document.getElementById("hamburgerIcon");
const navLinks = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  
  if (navLinks.classList.contains("active")) {
    hamburgerIcon.classList.replace("fa-bars", "fa-xmark");
  } else {
    hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
  }
});

document.querySelectorAll(".nav-action a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
  });
});


const observerOptions = {
  root: null,
  threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observerInstance) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observerInstance.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 200);
});


window.addEventListener("scroll", () => {
  if (window.scrollY > 1000) {
    btn.classList.add("show");
  } else {
    btn.classList.remove("show");
  }
});


const capsuleBtn = document.getElementById('capsuleBtn');

window.addEventListener("scroll", () =>{
  if (window.scrollY > 1000) {
    capsuleBtn.classList.add('visible');
  } else {
    capsuleBtn.classList.remove('visible');
  }
});

capsuleBtn.addEventListener('click', () => {
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});