(() => {
  const modal = document.getElementById("consultationModal");
  const closeBtn = document.getElementById("consultationCloseBtn");
  const form = document.getElementById("consultationForm");
  const statusBox = document.getElementById("consultationStatus");
  const submitBtn = document.getElementById("consultationSubmitBtn");
  const nameInput = document.getElementById("consultName");
  const emailInput = document.getElementById("consultEmail");
  const phoneInput = document.getElementById("consultPhone");
  const typeSelect = document.getElementById("consultType");
  const projectNameInput = document.getElementById("consultProjectName");
  const messageInput = document.getElementById("consultMessage");
  const verifyCheckbox = document.getElementById("consultVerify");

  if (!modal || !form) return;

  let lastTrigger = null;

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 20);
    }
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function setFieldError(fieldName, inputEl, message) {
    const errEl = document.getElementById(`error-${fieldName}`);
    if (errEl) errEl.textContent = message || "";
    if (inputEl) {
      if (message) {
        inputEl.classList.add("is-invalid");
        inputEl.setAttribute("aria-invalid", "true");
      } else {
        inputEl.classList.remove("is-invalid");
        inputEl.removeAttribute("aria-invalid");
      }
    }
  }

  function setStatus(type, message) {
    if (!statusBox) return;
    if (!message) {
      statusBox.hidden = true;
      statusBox.textContent = "";
      statusBox.className = "consultation-status";
      return;
    }
    statusBox.hidden = false;
    statusBox.textContent = message;
    statusBox.className = `consultation-status is-${type}`;
  }

  function validateForm() {
    let valid = true;

    const name = (nameInput.value || "").trim();
    if (name.length < 2) {
      setFieldError("name", nameInput, "Please enter your full name.");
      valid = false;
    } else {
      setFieldError("name", nameInput, "");
    }

    const email = (emailInput.value || "").trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setFieldError("email", emailInput, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError("email", emailInput, "");
    }

    const phone = (phoneInput.value || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setFieldError("phone", phoneInput, "Please enter a valid phone number.");
      valid = false;
    } else {
      setFieldError("phone", phoneInput, "");
    }

    const projectType = (typeSelect.value || "").trim();
    if (!projectType) {
      setFieldError("projectType", typeSelect, "Please select a project type.");
      valid = false;
    } else {
      setFieldError("projectType", typeSelect, "");
    }

    const message = (messageInput.value || "").trim();
    if (message.length < 10) {
      setFieldError("message", messageInput, "Please share a brief message (at least 10 characters).");
      valid = false;
    } else {
      setFieldError("message", messageInput, "");
    }

    if (!verifyCheckbox.checked) {
      setFieldError("verified", verifyCheckbox, "Please confirm the verification checkbox before submitting.");
      valid = false;
    } else {
      setFieldError("verified", verifyCheckbox, "");
    }

    return valid;
  }

  document.querySelectorAll("[data-open-consultation]").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger));
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(trigger);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.hidden && e.key === "Escape") {
      closeModal();
    }
  });

  [nameInput, emailInput, phoneInput, typeSelect, messageInput, verifyCheckbox].forEach((el) => {
    if (!el) return;
    const evt = el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "input";
    el.addEventListener(evt, () => {
      if (el.classList.contains("is-invalid") || el === verifyCheckbox) {
        validateForm();
      }
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("", "");

    if (!validateForm()) {
      setStatus("error", "Please fix the highlighted fields above before submitting.");
      return;
    }

    const endpoint =
      (form.getAttribute("action") || "").trim() ||
      (typeof window.MITTI_OAK_CONSULTATION_ENDPOINT === "string"
        ? window.MITTI_OAK_CONSULTATION_ENDPOINT.trim()
        : "");

    if (!endpoint) {
      setStatus(
        "error",
        "Unable to submit: no consultation backend endpoint is configured to receive this request."
      );
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      projectType: typeSelect.value.trim(),
      projectName: (projectNameInput.value || "").trim(),
      message: messageInput.value.trim(),
      verified: Boolean(verifyCheckbox.checked)
    };

    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "SUBMITTING...";

    try {
      const response = await fetch(endpoint, {
        method: (form.getAttribute("method") || "POST").toUpperCase(),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success", "Thank you. Your consultation request has been received.");
      form.reset();
    } catch (err) {
      setStatus(
        "error",
        "Submission failed: could not reach the consultation service. Please try again later."
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
})();
