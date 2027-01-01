// Click a project screenshot to see it big (lightbox).
// Works with the mouse, the keyboard (Enter, arrow keys, Esc) and swipes on phones.

const lightbox = document.querySelector(".lightbox");
const bigImg = lightbox.querySelector(".lightbox-img");
const caption = lightbox.querySelector(".lightbox-caption");
const counter = lightbox.querySelector(".lightbox-count");

let current = []; // the screenshots of the project that is open
let index = 0; // which one is showing
let opener = null; // the thumbnail that was clicked, to give focus back on close

function show(i) {
  index = (i + current.length) % current.length; // wrap around: after the last comes the first
  const link = current[index];
  const thumb = link.querySelector("img");
  bigImg.src = link.href;
  bigImg.alt = thumb.alt;
  caption.textContent = thumb.alt;
  counter.textContent = index + 1 + " / " + current.length;
}

const VISIBLE = 4; // 1 big + 3 thumbnails, the same number as in style.css

document.querySelectorAll(".gallery").forEach((gallery) => {
  const links = [...gallery.querySelectorAll(".gallery-item")];

  // More screenshots than fit? Put a "+12" label on the last visible thumbnail.
  const hiddenCount = links.length - VISIBLE;
  if (hiddenCount > 0) {
    const last = links[VISIBLE - 1];
    last.dataset.more = "+" + hiddenCount;
    const note = document.createElement("span");
    note.className = "visually-hidden";
    note.textContent = " (and " + hiddenCount + " more screenshot" + (hiddenCount === 1 ? ")" : "s)");
    last.append(note);
  }

  links.forEach((link, i) => {
    link.addEventListener("click", (event) => {
      event.preventDefault(); // stay on the page instead of opening the image file
      current = links;
      opener = link;
      lightbox.classList.toggle("is-single", links.length === 1);
      show(i);
      lightbox.showModal();
    });
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));

// Arrow keys move between screenshots (Esc already closes a <dialog>)
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") show(index - 1);
  if (event.key === "ArrowRight") show(index + 1);
});

// Click on the dark area around the image closes it
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.classList.contains("lightbox-figure")) {
    lightbox.close();
  }
});

// Swipe left / right on phones
let touchStartX = null;
lightbox.addEventListener(
  "touchstart",
  (event) => {
    // Two fingers, or already zoomed in: the visitor is zooming or looking around, not swiping
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
    touchStartX = event.touches.length === 1 && !zoomed ? event.touches[0].clientX : null;
  },
  { passive: true },
);
lightbox.addEventListener("touchend", (event) => {
  if (touchStartX === null || current.length < 2) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 50) show(distance < 0 ? index + 1 : index - 1);
  touchStartX = null;
});

// When it closes, put the keyboard focus back on the thumbnail the visitor clicked
lightbox.addEventListener("close", () => {
  if (opener) opener.focus();
});
