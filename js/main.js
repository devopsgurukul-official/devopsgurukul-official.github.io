// EDIT: WhatsApp number used by every "wa" link (country code, digits only)
const WHATSAPP_NUMBER = "919424770177";

// Point every WhatsApp link at the number with its own pre-filled message
document.querySelectorAll("a.wa").forEach((link) => {
  const msg = link.dataset.msg || "Hi DevOps Gurukul!";
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// Theme: "light", "dark" or "system" (follows the device setting).
// The initial theme is applied by the inline script in <head>.
const root = document.documentElement;
const systemLight = window.matchMedia("(prefers-color-scheme: light)");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const themeButtons = document.querySelectorAll("[data-theme-option]");

function applyTheme(pref) {
  const light = pref === "light" || (pref === "system" && systemLight.matches);
  root.dataset.themePref = pref;
  root.dataset.theme = light ? "light" : "dark";
  themeMeta.content = light ? "#FFFFFF" : "#0D1420";
  themeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeOption === pref)));
}

themeButtons.forEach((b) =>
  b.addEventListener("click", () => {
    const pref = b.dataset.themeOption;
    try {
      localStorage.setItem("theme", pref);
    } catch (e) {}
    applyTheme(pref);
  })
);
systemLight.addEventListener("change", () => {
  if (root.dataset.themePref === "system") applyTheme("system");
});
applyTheme(root.dataset.themePref || "system");

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
function setMenuOpen(open) {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () => {
  setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => setMenuOpen(false))
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenuOpen(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav")) setMenuOpen(false);
});
window.matchMedia("(min-width: 75rem)").addEventListener("change", (event) => {
  if (event.matches) setMenuOpen(false);
});

// Header background once the page scrolls
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Fade sections in as they scroll into view
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    }),
  { rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 60}ms`;
  io.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();
