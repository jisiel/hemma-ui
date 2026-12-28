import { findAll, once } from "./dom.js";

/** Makes the fact in a disc smaller when it is wider than the disc, such as a very large amount. */
function fit(disc, fact) {
  fact.style.fontSize = "";
  const room = disc.clientWidth * (disc.classList.contains("hm-disc--chart") ? 0.6 : 0.88);
  const range = document.createRange();
  range.selectNodeContents(fact);
  const { width } = range.getBoundingClientRect();
  if (width > room) fact.style.fontSize = `${(parseFloat(getComputedStyle(fact).fontSize) * room) / width}px`;
}

export function initDiscs(root) {
  for (const disc of findAll(root, ".hm-disc")) {
    const fact = disc.querySelector(".hm-disc__fact");
    if (!fact || !once(disc, "disc")) continue;
    new ResizeObserver(() => fit(disc, fact)).observe(disc);
    document.fonts.ready.then(() => fit(disc, fact));
  }
}
