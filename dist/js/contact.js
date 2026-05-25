/**
 * Contact Form Module (ES Module)
 */

export function initContact() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const nameInput = contactForm.querySelector("#name");
  const emailInput = contactForm.querySelector("#email");
  const messageTextarea = contactForm.querySelector("#message");
  const submitButton = document.getElementById("submitButton");
  const contactFormContent = document.getElementById("contactFormContent");
  const successMessageContent = document.getElementById("successMessageContent");

  let isSubmitting = false;

  const handleInputChange = (event) => {
    const target = event.target;
    if (target.id === "name") {
      nameInput.value = target.value;
    } else if (target.id === "email") {
      emailInput.value = target.value;
    } else if (target.id === "message") {
      messageTextarea.value = target.value;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.innerHTML = `
      <div class="flex items-center gap-2.5">
        <div class="w-4 h-4 border-2 border-slate-900 border-t-white rounded-full animate-spin"></div>
        <span>Transmission in progress...</span>
      </div>`;

    // Simulate standard 2-second transit latency
    await new Promise((resolve) => setTimeout(resolve, 2000));

    isSubmitting = false;

    if (contactFormContent && successMessageContent) {
      contactFormContent.classList.add("hidden");
      successMessageContent.classList.remove("hidden");
    }

    setTimeout(() => {
      nameInput.value = "";
      emailInput.value = "";
      messageTextarea.value = "";
      
      if (contactFormContent && successMessageContent) {
        contactFormContent.classList.remove("hidden");
        successMessageContent.classList.add("hidden");
      }
      
      submitButton.disabled = false;
      submitButton.innerHTML = `
        <div class="flex items-center gap-2">
          <i class="bx bx-send text-base group-hover:translate-x-0.5 transition-transform"></i>
          <span>Send Message</span>
        </div>`;
    }, 4000);
  };

  nameInput.addEventListener("input", handleInputChange);
  emailInput.addEventListener("input", handleInputChange);
  messageTextarea.addEventListener("input", handleInputChange);
  contactForm.addEventListener("submit", handleSubmit);
}
