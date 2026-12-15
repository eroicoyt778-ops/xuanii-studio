const STUDIO_EMAIL = "xuaniidev@gmail.com";

document.querySelectorAll(".js-year").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

const topNav = document.getElementById("topNav");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  if (!menuBtn || !navLinks) return;
  navLinks.classList.remove("active");
  menuBtn.setAttribute("aria-expanded", "false");
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = navLinks.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("active") && topNav && !topNav.contains(e.target)) {
      closeMenu();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("contactFeedback");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const contact = document.getElementById("cEmail").value.trim();
    const site = document.getElementById("cSite").value.trim();
    const msg = document.getElementById("cMsg").value.trim();

    const subject = `Consulta Web — ${name}`;
    const body =
      `Nombre / Empresa: ${name}\n` +
      `Contacto: ${contact}\n` +
      (site ? `Sitio actual: ${site}\n` : "") +
      `\nMensaje:\n${msg}`;

    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (feedback) {
      feedback.textContent = `Correo preparado para ${STUDIO_EMAIL}. Responderemos a la mayor brevedad posible.`;
      feedback.classList.add("show");
    }
  });
}
