import { findAll } from "./dom.js";

/* The pages of an app scroll sideways when they do not have room. The open one is then in sight from the start. */
export function initPageNavs(root) {
  for (const current of findAll(root, ".hm-segmented-control--pages > [aria-current]")) {
    const nav = current.parentElement;
    const [outer, inner] = [nav, current].map((element) => element.getBoundingClientRect());
    const room = 24; // Shows a part of the page beside it, so that it is clear that there are more.
    if (inner.right > outer.right) nav.scrollLeft += inner.right - outer.right + room;
    else if (inner.left < outer.left) nav.scrollLeft -= outer.left - inner.left + room;
  }
}
