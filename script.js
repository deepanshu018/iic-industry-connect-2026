// Replace this value with the responder URL printed by main.py.
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSce_HhtGr-onS6qd3h8x9OyTN4fl4vnTWeEh6u0zfA0a7ElMA/viewform?usp=dialog";
const link = document.getElementById("openForm");
const statusText = document.getElementById("status");
link.href = FORM_URL;
if (FORM_URL.includes("PASTE_GOOGLE_FORM")) {
  statusText.textContent = "Setup pending: add your Google Form link in script.js.";
} else {
  window.setTimeout(() => {
    statusText.textContent = "Opening the feedback form…";
    window.location.href = FORM_URL;
  }, 3200);
}
