/*
 * Turns a section of our own Markdown files into HTML, so that the catalogue and the files say the same.
 * It knows only what those files use: paragraphs, lists, code, links and bold text.
 */
const REPOSITORY = "https://github.com/sirenelwing/hemma-ui/blob/main/";

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const inline = (text, file) =>
  escape(text)
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith("`")
        ? `<code>${part.slice(1, -1)}</code>`
        : part.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
    )
    .join("")
    .replace(/\[(.+?)\]\((.+?)\)/g, (_, label, href) => `<a class="hm-link" href="${new URL(href, REPOSITORY + file)}">${label}</a>`);

/* From the heading to the next one. */
export function markdownSection(text, file, heading) {
  const lines = text.replaceAll("\r\n", "\n").split("\n");
  const start = lines.findIndex((line) => /^#+ /.test(line) && line.replace(/^#+ /, "") === heading);
  if (start < 0) throw new Error(`${file} has no heading "${heading}"`);
  const html = [];
  let list = "";
  let count = 0;
  let codes = 0;
  const close = () => {
    if (list) html.push(`</${list}>`);
    list = "";
  };
  for (let index = start + 1; index < lines.length && !/^#+ /.test(lines[index]); index += 1) {
    const line = lines[index];
    const [, mark, item] = line.match(/^(-|\d+\.) (.+)$/) ?? [];
    if (line.startsWith("```")) {
      const end = lines.indexOf("```", index + 1);
      close();
      const language = line.slice(3);
      html.push(`<pre tabindex="0" role="region"${language ? ` data-language="${language}"` : ""} aria-label="${heading}, code ${++codes}"><code>${escape(lines.slice(index + 1, end).join("\n"))}</code></pre>`);
      index = end;
    } else if (item) {
      const kind = mark === "-" ? "ul" : "ol";
      // Code between two steps ends the list, so the next one goes on from the same number.
      if (list !== kind) {
        close();
        count = Number.parseInt(mark, 10) || 1;
        html.push(kind === "ol" && count > 1 ? `<ol start="${count}">` : `<${kind}>`);
        list = kind;
      }
      html.push(`<li>${inline(item, file)}</li>`);
    } else if (line.trim()) {
      close();
      html.push(`<p>${inline(line, file)}</p>`);
    }
  }
  close();
  return html.join("\n");
}
