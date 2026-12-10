import { getBulletin } from "./data.js";
import { translate } from "./locale.js";

const dialog = document.querySelector("#metric-bulletin");
const closeButton = dialog?.querySelector("[data-dialog-close]");
const title = dialog?.querySelector("#metric-bulletin-title");
const content = dialog?.querySelector("#metric-bulletin-content");
let lastTrigger = null;

async function openBulletin(trigger) {
  if (!dialog || dialog.open) {
    return;
  }

  lastTrigger = trigger;
  title.textContent = translate("Information Bulletin");
  content.textContent = translate("Loading bulletin...");
  dialog.showModal();
  closeButton.focus();

  try {
    const bulletin = await getBulletin();
    if (!dialog.open) {
      return;
    }

    const section = bulletin[trigger.dataset.bulletin];
    if (!section) {
      return;
    }

    title.textContent = section.title;
    const paragraph = document.createElement("p");
    paragraph.textContent = section.body;
    content.replaceChildren(paragraph);
  } catch {
    if (!dialog.open) return;
    title.textContent = translate("Information unavailable");
    const paragraph = document.createElement("p");
    paragraph.textContent = translate("This information is temporarily unavailable. Please try again later.");
    content.replaceChildren(paragraph);
  }
}

if (dialog && closeButton && title && content) {
  document.querySelectorAll("[data-bulletin]").forEach((trigger) => {
    trigger.addEventListener("click", () => openBulletin(trigger));
  });

  function closeBulletin() {
    if (dialog.open) dialog.close();
    queueMicrotask(() => lastTrigger?.focus());
  }

  closeButton.addEventListener("click", closeBulletin);
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    closeBulletin();
  });
  dialog.addEventListener("cancel", () => queueMicrotask(() => lastTrigger?.focus()));
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) {
      return;
    }

    const bounds = dialog.getBoundingClientRect();
    const outsideDialog = event.clientX < bounds.left
      || event.clientX > bounds.right
      || event.clientY < bounds.top
      || event.clientY > bounds.bottom;
    if (outsideDialog) {
      closeBulletin();
    }
  });
}
