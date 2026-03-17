// ===== Theme Toggle (Dark/Light) =====
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") document.body.classList.add("light");
setThemeIcon();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  setThemeIcon();
});

function setThemeIcon(){
  themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
}

// ===== Mobile Menu =====
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Close menu on link click (mobile)
nav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});

// ===== Scroll Reveal =====
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.15 });

reveals.forEach(el => io.observe(el));

// ===== Footer Year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Fake Send Button =====
document.getElementById("fakeSendBtn").addEventListener("click", () => {
  alert("Message UI only ✅\nReal sending needs backend (Node/Email API).");
});