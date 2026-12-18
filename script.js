
const themes = ["theme-1", "theme-2"];
let currentThemeIndex = 0;

const colorBtn = document.getElementById("colorBtn");
colorBtn.addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  document.body.setAttribute("data-theme", themes[currentThemeIndex]);
});


document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.getElementById("hamburger");
    const hamburgerIcon = document.getElementById("hamburgerIcon");
    const navLinks = document.getElementById("mobileMenu");

    // Open and close hamburger menu

    hamburger.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        if (isOpen) {

            hamburgerIcon.classList.replace("fa-bars", "fa-xmark");

            hamburger.setAttribute("aria-expanded", "true");
            hamburger.setAttribute("aria-label", "Close navigation menu");

        } else {

            hamburgerIcon.classList.replace("fa-xmark", "fa-bars");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Open navigation menu");

        }

    });

    // Close menu when a navigation link is clicked

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            hamburgerIcon.classList.replace("fa-xmark", "fa-bars");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Open navigation menu");

        });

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


// var msg = document.getElementById("msg");
//   msg.addEventListener("input", function () { document.getElementById("n").textContent = msg.value.length; });

// var f = document.getElementById("f");

//   function fail(id, text) {
//     var el = document.getElementById(id);
//     var err = document.getElementById(id + "-err");
//     if (el.setAttribute) el.setAttribute("aria-invalid", text ? "true" : "false");
//     err.textContent = text || "";
//     return !text;
//   };

//   function validate() {
//     var ok = true, first = null;
//     function check(id, text) { if (!fail(id, text)) { ok = false; if (!first) first = document.getElementById(id); } }
//     var name = f.name.value.trim();
//     var email = f.email.value.trim();
//     check("name", name ? "" : "Enter your full name.");
//     check("email", !email ? "Enter your email address." : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter an email address like name@example.com."));
//     check("msg", f.msg.value.trim().length >= 10 ? "" : "Write at least 10 characters.");
//     if (first) first.focus();
//     return ok;
//   };

 var f = document.getElementById("contactForm");

  function fail(id, text) {
    document.getElementById(id).setAttribute("aria-invalid", text ? "true" : "false");
    document.getElementById(id + "-err").textContent = text || "";
    return !text;
  }

  function validate() {
    var ok = true, first = null;
    function check(id, text) {
      if (!fail(id, text)) { ok = false; if (!first) first = document.getElementById(id); }
    }
    var name  = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var msg   = document.getElementById("msg").value.trim();

    check("name", name ? "" : "Enter your full name.");
    check("email", !email ? "Enter your email address."
      : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter an email address like name@example.com."));
    check("msg", msg.length >= 10 ? "" : "Write at least 10 characters.");

    if (first) first.focus();
    return ok;
  }

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validate()) alert("Valid!");
  });

  document.getElementById("msg").addEventListener("input", function () {
    document.getElementById("n").textContent = this.value.length;
  });