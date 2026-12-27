/* Stands in for the server in the example app. Not part of Hemma UI. */

/* Nothing is sent. A message takes the place of the saved change. */
document.addEventListener("submit", (event) => {
  event.preventDefault();
  const dialog = event.target.closest("dialog");
  event.target.reset();
  if (!dialog) return showMessage();
  // Hemma UI first gives focus back to the control that opened the dialog.
  dialog.addEventListener("close", showMessage, { once: true });
  dialog.close();
});

function showMessage() {
  document.querySelector("[data-app-content] > [role=status]")?.remove();
  const message = document.querySelector("[data-app-message]").content.firstElementChild.cloneNode(true);
  document.querySelector("[data-app-content]").prepend(message);
  message.focus();
}

/* Ticking something changes the numbers and draws the steps again. The guide has the calculation. */
function countTicked(group) {
  const boxes = [...group.querySelectorAll("[type=checkbox]")];
  const done = boxes.filter((box) => box.checked).length;
  const left = boxes.length - done;
  for (const text of group.querySelectorAll("[data-app-done]")) text.textContent = done;
  for (const text of group.querySelectorAll("[data-app-left]")) text.textContent = left;
  group.querySelectorAll(".hm-progress__step").forEach((step, index) => {
    if (index < done) step.dataset.level = done === 1 ? 10 : 1 + Math.round((9 * index) / (done - 1));
    else delete step.dataset.level;
  });
  const waits = group.querySelector("[data-app-waits]");
  if (waits) {
    waits.textContent = `, ${left ? "something" : "nothing"} waits`;
    group.querySelector(".hm-dot").classList.toggle("hm-dot--hollow", !left);
  }
}

/* The heading of a page with several lists counts them all. */
function countPage() {
  const total = document.querySelector("h1 [data-app-left]");
  const boxes = document.querySelectorAll("main [type=checkbox]:not(:checked)");
  if (total) total.textContent = boxes.length;
}

function filterRows(value) {
  for (const row of document.querySelectorAll("[data-app-value]")) row.hidden = value !== "" && row.dataset.appValue !== value;
  for (const group of document.querySelectorAll("[data-app-group]:has([data-app-value])")) group.hidden = !group.querySelector("[data-app-value]:not([hidden])");
}

document.addEventListener("change", (event) => {
  const group = event.target.closest("[data-app-progress]");
  if (group) {
    countTicked(group);
    countPage();
  }
  if (event.target.closest("[data-app-filter]")) filterRows(event.target.value);
});

/* The browser may bring back choices when someone returns to the page. */
addEventListener("pageshow", () => {
  document.querySelectorAll("[data-app-progress]").forEach(countTicked);
  countPage();
  const chosen = document.querySelector("[data-app-filter] :checked");
  if (chosen) filterRows(chosen.value);
});
