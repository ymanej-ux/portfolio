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
