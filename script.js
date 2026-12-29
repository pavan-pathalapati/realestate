(() => {
  const form = document.getElementById("lead-form");
  const button = document.getElementById("submit-button");
  const message = document.getElementById("form-message");
  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "";
    message.className = "form-message";

    if (!form.reportValidity()) return;

    const webhookUrl = window.REAL_ESTATE_CONFIG?.webhookUrl?.trim();
    if (!webhookUrl) {
      message.textContent = "The enquiry form is not connected yet. Please try again later.";
      message.classList.add("error");
      return;
    }

    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      interest: String(data.get("interest") || "")
    };

    if (!payload.name || !payload.email) {
      message.textContent = "Please enter your name and a valid email address.";
      message.classList.add("error");
      return;
    }

    button.disabled = true;
    button.innerHTML = 'Submitting… <span aria-hidden="true">↗</span>';

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Webhook returned HTTP " + response.status);

      form.reset();
      message.textContent = "Thank you. Your enquiry has been submitted successfully.";
      message.classList.add("success");
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      message.textContent = "We couldn't submit your enquiry. Please try again.";
      message.classList.add("error");
    } finally {
      button.disabled = false;
      button.innerHTML = 'Submit enquiry <span aria-hidden="true">→</span>';
    }
  });
})();
