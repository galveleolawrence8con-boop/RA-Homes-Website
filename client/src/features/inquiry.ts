import {
  isMessengerDisplayName,
  validateInquiry,
  type InquiryField,
} from "../../../shared/inquiry.js";
import { services } from "../data/services.js";

export function bindInquiryForm(form: HTMLFormElement, onSuccess: (reference: string) => void): void {
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const errorBox = form.querySelector<HTMLElement>("#quoteError");
  const progress = form.querySelector<HTMLElement>("#quoteProgress");
  if (!submitButton || !errorBox || !progress) return;

  let submitting = false;
  let attempted = false;

  function readDraft() {
    const data = new FormData(form);
    return { ...Object.fromEntries(data), privacyConsent: data.has("privacyConsent") };
  }

  function setFieldErrors(errors: Record<string, unknown>, focus = false): void {
    let firstInvalid: HTMLElement | undefined;
    for (const field of form.querySelectorAll<HTMLElement>('[aria-describedby]')) {
      const message = errors[(field as HTMLInputElement).name as InquiryField];
      const feedback = document.getElementById(field.id + "-error");
      if (!feedback) continue;
      const invalid = typeof message === "string";
      feedback.hidden = !invalid;
      const nextMessage = invalid ? message : "";
      if (feedback.textContent !== nextMessage) feedback.textContent = nextMessage;
      if (invalid) {
        field.setAttribute("aria-invalid", "true");
        const details = field.closest("details");
        if (details) details.open = true;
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
    if (facebook instanceof HTMLInputElement) {
      const wrapper = facebook.closest<HTMLElement>(".quote-field");
      if (wrapper) wrapper.hidden = !facebook.required && facebook.value.trim() === "";
      if (hint) {
        hint.classList.toggle("contact-hint-active",
          facebook.required && isMessengerDisplayName(facebook.value.trim()));
      }
    }
    if (attempted) {
      const result = validateInquiry(draft);
      setFieldErrors(result.valid ? {} : result.fields);
    }
  }

  const serviceSelect = form.querySelector<HTMLSelectElement>("#quote-service");
  const projectHint = form.querySelector("#quote-description-hint");
  const specs = form.querySelector<HTMLDetailsElement>("#quoteProjectSpecs");

  function updateProjectGuide(): void {
    const selected = serviceSelect?.value;
    const guidance = services.find((service) => service.title === selected)?.quoteHint;
    if (projectHint) {
      projectHint.textContent = guidance ?? (selected === "Textile products"
        ? "List the textiles you need, their sizes and quantities."
        : "Include any requirements you already know.");
    }
    if (specs && selected === "Custom furniture upholstery") specs.open = true;
  }

  serviceSelect?.addEventListener("change", updateProjectGuide);
  updateProjectGuide();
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
    progress.textContent = "Sending your inquiry…";

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.value, website: new FormData(form).get("website") }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const result = payload && typeof payload === "object" ? payload as Record<string, unknown> : {};
      if (response.status !== 201 || typeof result.reference !== "string" || !result.reference) {
        errorBox.textContent = typeof result.error === "string"
          ? result.error
          : "The inquiry could not be saved. Your entries are still here.";
        if (result.fields && typeof result.fields === "object") {
          setFieldErrors(result.fields as Record<string, unknown>, true);
        }
        return;
      }

      if (form.isConnected) onSuccess(result.reference);
    } catch {
      errorBox.textContent = "The inquiry server could not be reached. Your entries are still here.";
    } finally {
      submitting = false;
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      progress.textContent = "";
    }
  });
}
