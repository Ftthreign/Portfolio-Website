const contactForm = document.getElementById("contactForm");
const nameInput = contactForm.querySelector("#name");
const emailInput = contactForm.querySelector("#email");
const messageTextarea = contactForm.querySelector("#message");
const submitButton = document.getElementById("submitButton");
const contactFormContent = document.getElementById("contactFormContent");
const successMessageContent = document.getElementById("successMessageContent");
const quickMessageButtons = document.getElementById("quickMessageButtons");

let isSubmitting = false;
let isSubmitted = false;

const handleInputChange = (event) => {
  // Update the 'value' attribute to reflect changes for persistent state
  if (event.target.id === "name") {
    nameInput.value = event.target.value;
  } else if (event.target.id === "email") {
    emailInput.value = event.target.value;
  } else if (event.target.id === "message") {
    messageTextarea.value = event.target.value;
  }
};

const handleQuickMessage = (message) => {
  messageTextarea.value = message; // Set the textarea value directly
};

const handleSubmit = async (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  isSubmitting = true;
  submitButton.disabled = true;
  submitButton.innerHTML = `<div class="flex items-center gap-2"><div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Sending...</div>`;

  // Simulate form submission
  await new Promise((resolve) => setTimeout(resolve, 2000));

  isSubmitted = true;
  isSubmitting = false;

  contactFormContent.classList.add("hidden");
  successMessageContent.classList.remove("hidden");

  // Reset form after 3 seconds
  setTimeout(() => {
    isSubmitted = false;
    nameInput.value = "";
    emailInput.value = "";
    messageTextarea.value = "";
    contactFormContent.classList.remove("hidden");
    successMessageContent.classList.add("hidden");
    submitButton.disabled = false;
    submitButton.innerHTML = `<div class="flex items-center gap-2"><svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>Send Message</div>`;
  }, 3000);
};

// Add event listeners
nameInput.addEventListener("input", handleInputChange);
emailInput.addEventListener("input", handleInputChange);
messageTextarea.addEventListener("input", handleInputChange);
contactForm.addEventListener("submit", handleSubmit);

quickMessageButtons.addEventListener("click", (event) => {
  if (event.target.classList.contains("quick-message-btn")) {
    handleQuickMessage(event.target.textContent.trim());
  }
});
