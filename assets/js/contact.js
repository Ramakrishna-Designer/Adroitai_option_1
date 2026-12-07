(() => {
  const form = document.querySelector("#enquiry-form");
  const fields = [...form.querySelectorAll("input,textarea,select")];
  const status = document.querySelector("#form-status");
  const save = document.querySelector("#save-draft");
  const interest = document.querySelector("#interest");
  const service = new URLSearchParams(location.search).get("service");
  if ([...interest.options].some((o) => o.value === service))
    interest.value = service;
  form.noValidate = true;
  document.querySelector("#submit-enquiry").disabled = false;
  let draft = "";
  function validate(field) {
    const value = field.value.trim();
    let error = "";
    if (field.required && !value)
      error =
        field === interest
          ? "Choose a service or select Help me choose."
          : "Please enter your " +
            field.labels[0].textContent.toLowerCase() +
            ".";
    else if (field.type === "email" && !field.validity.valid)
      error = "Enter a valid email address.";
    else if (
      field.type === "tel" &&
      value &&
      (!/^\+?[\d\s().-]+(?:\s*(?:x|ext\.?)\s*\d{1,6})?$/i.test(value) ||
        !/^\d{6,15}$/.test(value.split(/(?:x|ext\.?)/i)[0].replace(/\D/g, "")))
    )
      error = "Enter 6–15 digits, including the country code if needed.";
    field.setAttribute("aria-invalid", String(Boolean(error)));
    document.getElementById(field.id + "-error").textContent = error;
    return !error;
  }
  for (const field of fields) {
    field.addEventListener("blur", () => {
      if (field.value || field.hasAttribute("aria-invalid")) validate(field);
    });
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
      draft = "";
      save.hidden = true;
      status.textContent = "";
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      status.dataset.error = "true";
      status.textContent = "Review the highlighted fields.";
      invalid[0].focus();
      return;
    }
    draft =
      "Adroit AI LLC — Project enquiry\n\n" +
      fields
        .map(
          (field) =>
            field.labels[0].textContent.replace(" (optional)", "") +
            "\n" +
            (field === interest
              ? interest.selectedOptions[0].textContent
              : field.value.trim() || "—"),
        )
        .join("\n\n");
    save.hidden = false;
    status.dataset.error = "false";
    status.textContent =
      "Your enquiry draft is ready to download. No message has been sent.";
  });
  save.addEventListener("click", () => {
    if (!draft) return;
    const url = URL.createObjectURL(
      new Blob([draft], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "adroit-ai-enquiry.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
