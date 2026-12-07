import { getBulletin } from "./data.js";

const dialog = document.querySelector("#metric-bulletin");
const closeButton = dialog?.querySelector("button[aria-label='Close bulletin']");
const title = dialog?.querySelector("#metric-bulletin-title");
const content = dialog?.querySelector("#metric-bulletin-content");
let lastTrigger = null;

async function openBulletin(trigger) {
  if (!dialog || dialog.open) {
    return;
  }

  lastTrigger = trigger;
  title.textContent = "Information Bulletin";
  content.textContent = "Loading bulletin...";
  dialog.showModal();
  closeButton.focus();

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
}

if (dialog && closeButton && title && content) {
  document.querySelectorAll("[data-bulletin]").forEach((trigger) => {
    trigger.addEventListener("click", () => openBulletin(trigger));
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => lastTrigger?.focus());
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
      dialog.close();
    }
  });
}
