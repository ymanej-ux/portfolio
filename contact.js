// Contact form: checks the inputs, shows friendly errors, then sends through Web3Forms.
// Without JavaScript the form still works: the browser checks "required" fields
// and posts straight to Web3Forms.

const form = document.getElementById("contact-form");
const statusBox = form.querySelector(".form-status");
const submitButton = form.querySelector('button[type="submit"]');

// We show our own friendly messages, so turn off the browser's default pop-ups.
form.noValidate = true;

// Each rule returns an error message, or "" when the value is OK.
const rules = {
  name(value) {
    if (value === "") return "Please enter your name.";
    if (value.length < 2) return "Your name looks too short.";
    return "";
  },
  email(value) {
    if (value === "") return "Please enter your email, so I can reply to you.";
    // Simple check: something@something.something (no spaces)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "That email doesn't look right. Example: juan@gmail.com";
    return "";
  },
  phone(value) {
    if (value === "") return ""; // optional
    if (!/^\+?[\d\s\-()]+$/.test(value)) return "Please use only numbers, spaces, + or -.";
    const digits = value.replace(/\D/g, "").length;
    if (digits < 7 || digits > 15) return "That number looks incomplete. Example: 0917 123 4567";
    return "";
  },
  message(value) {
    if (value === "") return "Please write a message.";
    if (value.length < 10) return "Please tell me a bit more (at least 10 characters).";
    return "";
  },
};

function showError(field, message) {
  const errorBox = document.getElementById(field.id + "-error");
  errorBox.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function checkField(field) {
  const message = rules[field.name](field.value.trim());
  showError(field, message);
  return message === "";
}

const fields = Object.keys(rules).map((name) => form.elements[name]);

// Check a field when the visitor leaves it, and clear the error as soon as they fix it.
fields.forEach((field) => {
  field.addEventListener("blur", () => {
    if (field.value.trim() !== "") checkField(field);
  });
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") checkField(field);
  });
});

function setStatus(text, type) {
  statusBox.textContent = text;
  statusBox.className = "form-status" + (type ? " is-" + type : "");
}

const SEND_TIMEOUT = 15000; // 15 seconds
const buttonText = submitButton.textContent;
let sending = false;

// We do not use button.disabled: it throws keyboard users back to the top of the page.
// aria-disabled tells screen readers the same thing, and the button keeps the focus.
function setSending(on) {
  sending = on;
  submitButton.setAttribute("aria-disabled", String(on));
  submitButton.textContent = on ? "Sending…" : buttonText;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return; // a second click or Enter while sending does nothing

  // Check every field (to show all errors at once), then move the cursor to the first problem.
  const results = fields.map(checkField);
  const firstInvalid = fields[results.indexOf(false)];
  if (firstInvalid) {
    firstInvalid.focus();
    setStatus("Please fix the highlighted fields.", "error");
    return;
  }

  if (form.elements.access_key.value === "YOUR_ACCESS_KEY_HERE") {
    setStatus("The form is not connected yet (missing Web3Forms access key).", "error");
    return;
  }

  setSending(true);
  setStatus("Sending…", "");

  // Slow or lost connection: stop waiting after SEND_TIMEOUT, so the visitor is never stuck on "Sending…"
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT);

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
      signal: controller.signal,
    });
    const result = await response.json();

    if (response.ok && result.success) {
      form.reset();
      setStatus("Thank you! Your message was sent. I'll reply as soon as I can.", "success");
    } else {
      throw new Error(result.message || "HTTP " + response.status);
    }
  } catch (error) {
    console.error("Contact form error:", error);
    if (controller.signal.aborted) {
      // We stopped waiting, so we cannot know if the message arrived. Say so honestly.
      setStatus(
        "This is taking too long, so I can't tell if your message was sent. Please check your internet and try again, or reach me on LinkedIn.",
        "error",
      );
    } else {
      setStatus("Sorry, your message could not be sent. Please try again, or reach me on LinkedIn.", "error");
    }
  } finally {
    clearTimeout(timer);
    setSending(false);
  }
});
