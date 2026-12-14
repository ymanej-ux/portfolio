// Hamburger menu for phones.
// The button is only visible on small screens (see style.css).
// Without JavaScript the menu links simply stay visible, so the menu always works.

const navbar = document.querySelector(".navbar");
const toggle = navbar.querySelector(".menu-toggle");
const links = navbar.querySelector(".menu-links");

// Tell the CSS that JavaScript is running, so it may hide the links behind the button
navbar.classList.add("has-js");

function setOpen(open) {
  navbar.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
}

toggle.addEventListener("click", () => {
  setOpen(toggle.getAttribute("aria-expanded") !== "true");
});

// Tapping a link closes the menu (the page scrolls to that section)
links.addEventListener("click", (event) => {
  if (event.target.closest("a")) setOpen(false);
});

// Esc closes the menu and puts the keyboard focus back on the button
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navbar.classList.contains("menu-open")) {
    setOpen(false);
    toggle.focus();
  }
});

// Tapping anywhere outside the header closes the menu
document.addEventListener("click", (event) => {
  if (!navbar.contains(event.target)) setOpen(false);
});

// Turning the phone sideways (wider screen) also closes it
window.matchMedia("(min-width: 701px)").addEventListener("change", () => setOpen(false));

// "You are here": mark the menu link of the section that is in the middle of the screen.
// aria-current tells screen readers which link is the current one; style.css colors it.
const menuLinks = [...links.querySelectorAll('a[href^="#"]')];
const sections = menuLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function markCurrent(id) {
  menuLinks.forEach((link) => {
    if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

if ("IntersectionObserver" in window) {
  // The "watch line" is a thin band in the middle of the screen (45% from the top, 50% from the bottom).
  // Whichever section crosses that band is the current one.
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) markCurrent(entry.target.id);
      });
      // Back at the top (hero) or no section in the band: no link is marked
      if (window.scrollY + window.innerHeight * 0.45 < sections[0].offsetTop) markCurrent(null);
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => watcher.observe(section));
}
