// Show the current year in the footer.
const year = new Date().getFullYear();
document.getElementById("year").textContent = year;

// EmailJS dashboard values. The public key is safe to use in browser code.
const emailJsServiceId = "service_mon6kbv";
const emailJsTemplateId = "template_jmbbo0i";
const emailJsPublicKey = "ueG0mc59768h6IahU";

// Send contact form submissions through EmailJS to the portfolio inbox.
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");
const copyEmailButton = document.querySelector(".copy-email");
const copyStatus = document.getElementById("email-copy-status");
const contactEmail = "shashanth.in09@gmail.com";

copyEmailButton.addEventListener("click", function () {
  if (!navigator.clipboard) {
    copyStatus.textContent = "Copy is unavailable in this browser.";
    return;
  }

  navigator.clipboard.writeText(contactEmail).then(function () {
    copyStatus.textContent = "Email copied";
  }).catch(function () {
    copyStatus.textContent = "Could not copy email. Please select it and copy.";
  });
});

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');

  // Ignore bot submissions caught by the hidden honeypot field.
  if (contactForm.elements["website"].value) return;

  submitButton.disabled = true;
  formNote.textContent = "Making a connection... 🚀";

  try {
    if (!window.emailjs) {
      throw new Error("EmailJS did not load.");
    }

    await emailjs.sendForm(emailJsServiceId, emailJsTemplateId, contactForm, {
      publicKey: emailJsPublicKey
    });
    contactForm.reset();
    formNote.textContent = "Connection established! Let's turn your ideas into reality. 🚀";
  } catch {
    formNote.textContent = "Oops! The connection dropped. Let's connect through email instead.";
  } finally {
    submitButton.disabled = false;
  }
});

