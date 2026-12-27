import { delegate } from "./dom.js";

const hasFiles = (event) => event.dataTransfer?.types.includes("Files");
const inputOf = (area) => area.querySelector("input[type=file]:not(:disabled)");

delegate("dragover", ".hm-file-upload", (event, area) => {
  if (!hasFiles(event) || !inputOf(area)) return;
  event.preventDefault();
  area.toggleAttribute("data-hm-dragging", true);
});

delegate("dragleave", ".hm-file-upload", (event, area) => {
  if (!area.contains(event.relatedTarget)) area.removeAttribute("data-hm-dragging");
});

delegate("drop", ".hm-file-upload", (event, area) => {
  const input = inputOf(area);
  if (!hasFiles(event) || !input) return;
  event.preventDefault();
  area.removeAttribute("data-hm-dragging");
  const files = new DataTransfer();
  for (const file of event.dataTransfer.files) {
    files.items.add(file);
    if (!input.multiple) break;
  }
  input.files = files.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));
});
