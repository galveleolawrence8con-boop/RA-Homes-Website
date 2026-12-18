import {
  isMessengerDisplayName,
  validateInquiry,
  type InquiryField,
} from "../../../shared/inquiry.js";
import { navigateTo } from "../router.js";

export function bindInquiryForm(form: HTMLFormElement): void {
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const errorBox = form.querySelector<HTMLElement>("#quoteError");
  if (!submitButton || !errorBox) return;

  let submitting = false;
  let attempted = false;

  function readDraft() {
    const data = new FormData(form);
    const photoNames = data.getAll("photoNames").flatMap((file) =>
      file instanceof File && file.name ? [file.name] : [],
    );
    data.delete("photoNames");
    return { ...Object.fromEntries(data), photoNames, privacyConsent: data.has("privacyConsent") };
  }

  function setFieldErrors(errors: Record<string, unknown>, focus = false): void {
    let firstInvalid: HTMLElement | undefined;
    for (const field of form.querySelectorAll<HTMLElement>('[aria-describedby]')) {
      const message = errors[(field as HTMLInputElement).name as InquiryField];
      const feedback = document.getElementById(field.id + "-error");
      if (!feedback) continue;
      const invalid = typeof message === "string";
      feedback.hidden = !invalid;
      feedback.textContent = invalid ? message : "";
      if (invalid) {
        field.setAttribute("aria-invalid", "true");
        firstInvalid ??= field;
      } else {
        field.removeAttribute("aria-invalid");
      }
    }
    if (focus) firstInvalid?.focus();
  }

  function updateContactFields(): void {
    const draft = readDraft() as Record<string, unknown>;
    for (const [name, method] of [["email", "email"], ["phone", "phone"], ["facebookContact", "facebook"]]) {
      const field = form.elements.namedItem(name);
      if (!(field instanceof HTMLInputElement)) continue;
      field.required = draft.contactMethod === method;
      const marker = field.closest(".quote-field")?.querySelector<HTMLElement>(".required-mark");
      if (marker) marker.hidden = !field.required;
    }
    const facebook = form.elements.namedItem("facebookContact");
    const hint = document.getElementById("quote-facebookContact-hint");
    if (facebook instanceof HTMLInputElement && hint) {
      hint.classList.toggle("contact-hint-active",
        facebook.required && isMessengerDisplayName(facebook.value.trim()));
    }
    if (attempted) {
      const result = validateInquiry(draft);
      setFieldErrors(result.valid ? {} : result.fields);
    }
  }

  form.addEventListener("input", updateContactFields);
  form.addEventListener("change", updateContactFields);
  updateContactFields();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitting) return;

    attempted = true;
    const validation = validateInquiry(readDraft());
    if (!validation.valid) {
      errorBox.textContent = validation.error;
      setFieldErrors(validation.fields, true);
      return;
    }

    setFieldErrors({});
    errorBox.textContent = "";
    submitting = true;
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.textContent = "Saving inquiry…";

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.value, website: new FormData(form).get("website") }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const result = payload && typeof payload === "object" ? payload as Record<string, unknown> : {};
      if (!response.ok || typeof result.reference !== "string" || typeof result.submittedAt !== "string") {
        errorBox.textContent = typeof result.error === "string"
          ? result.error
          : "The inquiry could not be saved. Your entries are still here.";
        if (result.fields && typeof result.fields === "object") {
          setFieldErrors(result.fields as Record<string, unknown>, true);
        }
        return;
      }

      if (form.isConnected) navigateTo("success", { reference: result.reference, submittedAt: result.submittedAt });
    } catch {
      errorBox.textContent = "The inquiry server could not be reached. Your entries are still here.";
    } finally {
      submitting = false;
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.textContent = "Submit inquiry";
    }
  });
}
