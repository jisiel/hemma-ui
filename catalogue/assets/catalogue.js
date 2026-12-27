/* Behaviour for the catalogue itself. Not part of the library. */
document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const code = button.parentElement.querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(code);
    button.textContent = "Selected";
  }
  setTimeout(() => (button.textContent = "Copy"), 2000);
});

/* Forms in the examples have nowhere to go. */
document.addEventListener("submit", (event) => {
  if (event.target.method === "dialog") return;
  event.preventDefault();
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('.cat-example__preview a[href="#"]');
  if (link) event.preventDefault();
});
