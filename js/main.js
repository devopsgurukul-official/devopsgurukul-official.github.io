window.gkReady = true;

// WhatsApp number used by every "wa" link (country code, digits only)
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
  themeMeta.content = light ? "#F8F9FC" : "#06080F";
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
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Phones: show the bottom action bar once the hero buttons scroll out of view
const mobileCta = document.querySelector(".mobile-cta");
const heroCtas = document.querySelector(".hero-ctas");
new IntersectionObserver(([entry]) => {
  mobileCta.classList.toggle("show", !entry.isIntersecting && entry.boundingClientRect.top < 0);
}).observe(heroCtas);

// "Install app" button, shown only when the browser offers installation (Android/Chrome)
let installPrompt = null;
const installBtn = document.querySelector(".install-btn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => (installBtn.hidden = true));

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
