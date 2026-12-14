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

form.addEventListener("submit", async (event) => {
  event.preventDefault();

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

  submitButton.disabled = true;
  setStatus("Sending…", "");

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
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
    setStatus("Sorry, your message could not be sent. Please try again, or reach me on LinkedIn.", "error");
  } finally {
    submitButton.disabled = false;
  }
});
