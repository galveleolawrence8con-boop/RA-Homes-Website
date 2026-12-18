import {
  validateInquiry,
  type InquiryDraft,
} from "../../../shared/inquiry.js";
import { navigateTo } from "../router.js";

interface InquiryConfirmation {
  reference: string;
  submittedAt: string;
}

function readValue(form: HTMLFormElement, name: string): string {
  const element = form.elements.namedItem(name);
  if (
    element instanceof HTMLInputElement ||
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement
  ) {
    return element.value.trim();
  }
  return "";
}

function makeDraft(form: HTMLFormElement): InquiryDraft {
  const contactMethod = readValue(form, "contactMethod");
  const segment = readValue(form, "segment");
  const service = readValue(form, "service");
  const photoInput = form.elements.namedItem("photos");
  const photoNames =
    photoInput instanceof HTMLInputElement
      ? Array.from(photoInput.files ?? []).map((file) => file.name)
      : [];

  return {
    customer: readValue(form, "customer"),
    company: readValue(form, "company"),
    email: readValue(form, "email"),
    phone: readValue(form, "phone"),
    contactMethod: contactMethod as InquiryDraft["contactMethod"],
    facebookContact: readValue(form, "facebookContact"),
    segment: segment as InquiryDraft["segment"],
    service: service as InquiryDraft["service"],
    furniture: readValue(form, "furniture"),
    dimensions: readValue(form, "dimensions"),
    material: readValue(form, "material"),
    location: readValue(form, "location"),
    description: readValue(form, "description"),
    photoNames,
  };
}

function showError(form: HTMLFormElement, message: string, fieldName?: string): void {
  const errorBox = form.querySelector<HTMLElement>("#quoteError");
  if (errorBox) errorBox.textContent = message;
  if (fieldName) {
    const field = form.elements.namedItem(fieldName);
    if (field instanceof HTMLElement) field.focus();
  }
}

export function bindInquiryForm(form: HTMLFormElement): void {
  let submitting = false;
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitting || !submitButton) return;

    const draft = makeDraft(form);
    const validation = validateInquiry(draft);
    if (!validation.valid) {
      showError(form, validation.error, validation.field);
      return;
    }

    const acknowledgement = form.elements.namedItem("ack");
    if (!(acknowledgement instanceof HTMLInputElement) || !acknowledgement.checked) {
      showError(form, "Please confirm that this inquiry is saved locally only.", "ack");
      return;
    }

    const errorBox = form.querySelector<HTMLElement>("#quoteError");
    if (errorBox) errorBox.textContent = "";
    submitting = true;
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.textContent = "Saving inquiry…";

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.value),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok || !isConfirmation(payload)) {
        const message =
          isErrorResponse(payload) && payload.error
            ? payload.error
            : "The inquiry could not be saved. Your entries are still here; please try again.";
        showError(form, message);
        return;
      }

      navigateTo("success", {
        reference: payload.reference,
        submittedAt: payload.submittedAt,
      });
    } catch {
      showError(form, "The local inquiry server could not be reached. Your entries are still here; please try again.");
    } finally {
      submitting = false;
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.textContent = "Submit inquiry";
    }
  });
}

function isConfirmation(value: unknown): value is InquiryConfirmation {
  return (
    typeof value === "object" &&
    value !== null &&
    "reference" in value &&
    typeof value.reference === "string" &&
    "submittedAt" in value &&
    typeof value.submittedAt === "string"
  );
}

function isErrorResponse(value: unknown): value is { error?: string } {
  return typeof value === "object" && value !== null && "error" in value;
}
