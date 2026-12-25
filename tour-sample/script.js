const form = document.querySelector('#quote-form');
const tour = document.querySelector('#tour');
const date = document.querySelector('#date');
const people = document.querySelector('#people');
const result = document.querySelector('#result');

// Today's date as YYYY-MM-DD, so past dates cannot be picked
date.min = new Date().toLocaleDateString('en-CA');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stay on the page

  const price = Number(tour.value);       // price of the whole van, boat or group
  const share = Math.ceil(price / Number(people.value));
  const name = tour.options[tour.selectedIndex].text;

  result.textContent =
    `${name}: ₱${price.toLocaleString('en-PH')}\n` +
    `About ₱${share.toLocaleString('en-PH')} per person.\n` +
    'This is a sample, so no message is sent.';
});

// Stop and restart the welcome slideshow
const pause = document.querySelector('#pause');

pause.addEventListener('click', () => {
  const paused = document.querySelector('.hero').classList.toggle('paused');
  pause.setAttribute('aria-pressed', String(paused));
  pause.textContent = paused ? 'Play slideshow' : 'Pause slideshow';
});
