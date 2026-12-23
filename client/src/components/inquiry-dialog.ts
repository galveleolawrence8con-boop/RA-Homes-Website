import { business, projectSectors } from "../data/business.js";
import { catalogCategories, textileSwatches } from "../data/catalog.js";
import { services } from "../data/services.js";
import { escapeHtml } from "./html.js";
import { icon } from "./icons.js";

type InquiryContext = Partial<Record<"service" | "category" | "project" | "textile", string>>;

export function renderInquiryLink(label: string, context: InquiryContext = {}, variant = "outline"): string {
  const query = new URLSearchParams(context);
  const href = query.size ? "#quote?" + query : "#quote";
  return `<a class="pub-btn ${variant}" href="${escapeHtml(href)}" data-inquiry aria-haspopup="dialog">${escapeHtml(label)} ${icon("arrow")}</a>`;
}

function describeInquiry(query: URLSearchParams): { topic: string; message: string } {
  const project = projectSectors.find((entry) => entry.name === query.get("project"));
  const category = catalogCategories.find((entry) => entry.title === query.get("category"));
  const service = services.find((entry) => entry.title === query.get("service"));
  if (project) {
    return { topic: project.name, message: `Hello RA Home! I'd like a quotation for a similar project in the ${project.name.toLowerCase()} category. What details should I send?` };
  }
  const textile = textileSwatches.find((entry) => entry.name === query.get("textile"));
  if (textile) {
    return { topic: `${textile.name} · ${textile.material}`, message: `Hello RA Home! I'm interested in the ${textile.name} ${textile.material} textile. Could you share its details, availability and a quotation?` };
  }
  const topic = category?.title ?? service?.displayTitle ?? "";
  return {
    topic,
    message: topic
      ? `Hello RA Home! I'm interested in ${topic.toLowerCase()}. Could I request a quotation and learn about the available materials?`
      : "Hello RA Home! I'd like to request a quotation. What details should I send about my project?",
  };
}

export function createInquiryDialog(root: HTMLElement) {
  const destination = business.messengerUrl ?? business.facebookUrl;
  const dialog = document.createElement("dialog");
  dialog.className = "inquiry-dialog";
  dialog.setAttribute("aria-labelledby", "inquiry-title");
  dialog.setAttribute("aria-describedby", "inquiry-intro");
  dialog.innerHTML = `<div class="inquiry-dialog-content">
    <div class="inquiry-dialog-header">
      <h2 id="inquiry-title">Request a Quotation</h2>
      <button class="pub-btn icon-button" type="button" aria-label="Close quotation" data-close-inquiry autofocus>${icon("close")}</button>
    </div>
    <p class="inquiry-topic" hidden></p>
    <p id="inquiry-intro">Message RA Home with what you have so we can discuss your project and prepare a quote.</p>
    <ul class="inquiry-preparation">
      <li>Furniture type or requested service</li>
      <li>Photos of the furniture or space</li>
      <li>Approximate dimensions</li>
      <li>Preferred materials or design</li>
    </ul>
    <label for="inquiry-message">Message to copy (optional)</label>
    <textarea id="inquiry-message" rows="3"></textarea>
    <div class="inquiry-dialog-actions">
      <a class="pub-btn primary" href="${escapeHtml(destination)}" target="_blank" rel="noopener noreferrer">${icon("messenger")} ${business.messengerUrl ? "Continue to Messenger" : "Continue to Facebook"}</a>
      <button class="pub-btn outline" data-copy-inquiry type="button">Copy message</button>
    </div>
    <p class="inquiry-copy-status" role="status"></p>
    ${business.messengerUrl ? "" : "<p class=\"inquiry-handoff\">Select Message on the RA Home Facebook page to start a conversation.</p>"}
  </div>`;
  root.after(dialog);

  const topic = dialog.querySelector<HTMLElement>(".inquiry-topic")!;
  const draft = dialog.querySelector<HTMLTextAreaElement>("#inquiry-message")!;
  const status = dialog.querySelector<HTMLElement>(".inquiry-copy-status")!;
  const copy = dialog.querySelector<HTMLButtonElement>("[data-copy-inquiry]")!;
  let returnFocus: HTMLElement | null = null;

  function clearStatus(): void {
    status.textContent = "";
    copy.disabled = !draft.value.trim();
  }

  draft.addEventListener("input", clearStatus);
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = "Message copied.";
    } catch {
      draft.focus();
      draft.select();
      status.textContent = "Message selected. Use your device’s copy command.";
    }
  });
  dialog.querySelector("[data-close-inquiry]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    if (returnFocus?.isConnected && !returnFocus.closest("[inert]")) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });

  return {
    open(query: URLSearchParams, trigger: HTMLElement | null) {
      const inquiry = describeInquiry(query);
      topic.textContent = inquiry.topic;
      topic.hidden = !inquiry.topic;
      draft.value = inquiry.message;
      clearStatus();
      returnFocus = trigger;
      if (!dialog.open) dialog.showModal();
    },
    close() {
      if (dialog.open) dialog.close();
    },
  };
}
