// Replace this value with the responder URL printed by main.py.
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfuBZ7QTijR0F7DuHXZjatSuAErc1nLSXAb-8L4ysZE57n6KA/formResponse";
const link = document.getElementById("openForm");
const statusText = document.getElementById("status");
link.href = FORM_URL;
if (FORM_URL.includes("PASTE_GOOGLE_FORM")) {
  statusText.textContent = "Setup pending: add your Google Form link in script.js.";
} else {
  window.setTimeout(() => {
    window.location.replace(FORM_URL);
}, 2000);
}
