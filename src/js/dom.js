/** Listens on the document, so markup added later works without setup. */
export function delegate(type, selector, handler, options) {
  document.addEventListener(
    type,
    (event) => {
      if (!(event.target instanceof Element)) return;
      const match = event.target.closest(selector);
      if (match) handler(event, match);
    },
    options,
  );
}

/** Elements matching selector inside root, root itself included. */
export function findAll(root, selector) {
  const found = [...root.querySelectorAll(selector)];
  if (root instanceof Element && root.matches(selector)) found.unshift(root);
  return found;
}

/** True the first time it is called for an element and a component name. */
const prepared = new WeakMap();
export function once(element, name) {
  const names = prepared.get(element) ?? new Set();
  if (names.has(name)) return false;
  prepared.set(element, names.add(name));
  return true;
}

export const pageLanguage = () => document.documentElement.lang || undefined;
