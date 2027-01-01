// Light / dark mode switch.
// This file is loaded in <head> WITHOUT "defer", so part 1 runs before the page is drawn.
// style.css does the rest: [data-theme="light"] on <html> swaps all the color variables.

const STORAGE_KEY = "theme"; // the name we save the visitor's choice under in localStorage
const root = document.documentElement; // the <html> element

// Tell the CSS that JavaScript is running, so phones show the Menu button from the very first moment.
// (Before, nav.js did this later and the page jumped up while loading.)
root.classList.add("has-js");

// ---------- 1. Pick the theme for this visit ----------

// Returns "light" or "dark".
function getStartingTheme() {
  // Question 1: did this visitor already choose? (saved in localStorage by the switch)
  // (try/catch: some browsers block localStorage and throw an error, which would stop this whole file)
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Blocked: skip to the next question
  }

  // Question 2: is their phone or computer set to light mode?
  if (window.matchMedia("(prefers-color-scheme: light)").matches) return "light";

  // Question 3: nothing chosen anywhere: the original dark design
  return "dark";
}

root.dataset.theme = getStartingTheme(); // writes data-theme="light" or "dark" on <html>

// ---------- 2. The switch button (after the page has loaded) ----------

document.addEventListener("DOMContentLoaded", () => {
  const item = document.querySelector(".theme-item");
  const button = item.querySelector(".theme-toggle");
  const label = button.querySelector(".theme-label");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  // The words say what a click WILL do, so screen readers announce e.g. "Switch to light mode, button"
  function showTheme(theme) {
    root.dataset.theme = theme;
    label.textContent = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    // Phone browsers color their top bar with theme-color: keep it the same as the page
    if (themeColor) themeColor.content = theme === "dark" ? "#151412" : "#faf8f5";
  }

  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    showTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next); // remember it for the next visit
    } catch {
      // Some private-browsing modes block localStorage. The switch still works for this visit.
    }
  });

  showTheme(root.dataset.theme);
  item.hidden = false; // JavaScript works, so show the switch
});
