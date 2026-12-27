/* Stands in for the server in the example app. Not part of the library. */

/* Nothing is sent. A message takes the place of the saved change. */
document.addEventListener("submit", (event) => {
  event.preventDefault();
  const dialog = event.target.closest("dialog");
  event.target.reset();
  if (!dialog) return showMessage();
  // The library first gives focus back to the control that opened the dialog.
  dialog.addEventListener("close", showMessage, { once: true });
  dialog.close();
});

function showMessage() {
  document.querySelector("[data-app-content] > [role=status]")?.remove();
  const message = document.querySelector("[data-app-message]").content.firstElementChild.cloneNode(true);
  document.querySelector("[data-app-content]").prepend(message);
  message.focus();
}

/* Ticking something moves the progress bar above it. */
function countTicked(group) {
  const boxes = [...group.querySelectorAll("[type=checkbox]")];
  const ticked = boxes.filter((box) => box.checked).length;
  group.querySelector("progress").value = ticked;
  group.querySelector("[data-app-count]").textContent = `${ticked} of ${boxes.length}`;
  group.querySelector("[data-app-percent]").textContent = `${Math.round((100 * ticked) / boxes.length)} %`;
}

function filterPeople(name) {
  for (const row of document.querySelectorAll("[data-app-person]")) {
    row.hidden = name !== "" && row.dataset.appPerson !== name;
  }
}

document.addEventListener("change", (event) => {
  const group = event.target.closest("[data-app-progress]");
  if (group) countTicked(group);
  if (event.target.closest("[data-app-filter]")) filterPeople(event.target.value);
});

/* The browser may bring back choices when someone returns to the page. */
addEventListener("pageshow", () => {
  document.querySelectorAll("[data-app-progress]").forEach(countTicked);
  const chosen = document.querySelector("[data-app-filter] :checked");
  if (chosen) filterPeople(chosen.value);
});
