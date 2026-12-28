/* Forms in the examples that have a page of their own have nowhere to go. */
document.addEventListener("submit", (event) => {
  if (event.target.method === "dialog") return;
  event.preventDefault();
});
