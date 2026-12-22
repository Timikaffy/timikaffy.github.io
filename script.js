const EMAIL = "timikaffy202@gmail.com";
const WHATSAPP = "2348142557470"; // international format, no + or leading 0

const root = document.documentElement;
root.classList.add("js");

// Theme
const themeToggle = document.querySelector(".theme-toggle");
const syncThemeToggle = () =>
  themeToggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
syncThemeToggle();
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  syncThemeToggle();
});

// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Close" : "Menu";
};
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Highlight the section currently in view
const links = [...nav.querySelectorAll("a")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = links.find((a) => a.hash === `#${entry.target.id}`);
    if (!link) return;
    link.classList.toggle("active", entry.isIntersecting);
    if (entry.isIntersecting) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("main > section").forEach((section) => observer.observe(section));

// Contact form: hands the message to the visitor's email app or WhatsApp
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = data.get("subject").trim();
  const body = `${data.get("message").trim()}\n\n${data.get("name").trim()}`;

  if (event.submitter && event.submitter.value === "whatsapp") {
    const text = encodeURIComponent(`${subject}\n\n${body}`);
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank", "noopener");
  } else {
    const text = encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${text}`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
