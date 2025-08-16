const form = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    messageBox.textContent = "Please fill all fields.";
    messageBox.style.color = "red";
    return;
  }

  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email)) {
    messageBox.textContent = "Enter a valid email address.";
    messageBox.style.color = "red";
    return;
  }

  messageBox.textContent = "Thanks for reaching out!";
  messageBox.style.color = "lightgreen";
  form.reset();
});

const scrollBtn = document.getElementById("scrollTop");
window.onscroll = function () {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
};
scrollBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
