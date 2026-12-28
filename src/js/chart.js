import { findAll, once, pageLanguage } from "./dom.js";

const HEIGHT = 240;
const SVG = "http://www.w3.org/2000/svg";

function svg(name, attributes = {}, ...children) {
  const element = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  element.append(...children);
  return element;
}

function html(name, className, ...children) {
  const element = document.createElement(name);
  if (className) element.className = className;
  element.append(...children);
  return element;
}

const localeOf = (figure) => figure.dataset.hmLocale || pageLanguage();
const hueClass = ({ dataset }) => (dataset.hmHue ? `hm-hue-${dataset.hmHue}` : "");
/* A chart with only one series has the hue of the page, unless it says something else. */
const seriesClass = (heading, series) => (series.length === 1 && !heading.dataset.hmHue ? "hm-chart__mark--page" : hueClass(heading));
const textOf = (cell) => cell?.textContent.trim() ?? "";

/** The name of a series or a slice in the legend, as a link where it is one in the table. */
function nameOf(cell) {
  const link = cell.querySelector("a[href]");
  if (!link) return textOf(cell);
  const copy = html("a", "hm-link", textOf(cell));
  copy.href = link.getAttribute("href");
  return copy;
}

/* The drawing is hidden from assistive technology, since the table says the same. A legend with links is not. */
function hideDrawing(graphic) {
  const links = graphic.querySelector(".hm-chart__legend a");
  graphic.toggleAttribute("aria-hidden", false);
  for (const element of links ? graphic.querySelectorAll("svg") : [graphic]) element.setAttribute("aria-hidden", "true");
}

/** NaN for a cell that is missing, empty or not a number. */
function valueOf(cell) {
  const value = cell?.dataset.hmValue ?? textOf(cell);
  return value === "" ? NaN : Number(value);
}

let pen;
/** How wide a text is in the chart. A little generous, so that labels keep a distance. */
function widthOf(text) {
  pen ??= document.createElement("canvas").getContext("2d");
  if (!pen) return text.length * 7;
  pen.font = `13px ${getComputedStyle(document.body).fontFamily}`;
  return Math.max(Math.min(text.length, 40) * 7, pen.measureText(text).width * 1.1);
}

/** Cuts a text that is too wide. The table and the tooltip have all of it. */
function shorten(text, width) {
  if (widthOf(text) <= width) return text;
  const signs = [...text];
  while (signs.length > 1 && widthOf(`${signs.join("")}\u2026`) > width) signs.pop();
  return `${signs.join("").trimEnd()}\u2026`;
}

/** Round axis steps that cover the values. They include zero unless told otherwise. */
export function ticks(low, high, count = 4, zero = true) {
  let min = zero ? Math.min(0, low) : low;
  let max = zero ? Math.max(0, high) : high;
  if (min === max && zero) return [0, 1];
  if (min === max) [min, max] = [min - 1, max + 1];
  const rough = (max - min) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].find((factor) => factor * power >= rough) * power;
  const first = Math.floor(min / step);
  const last = Math.ceil(max / step);
  return Array.from({ length: last - first + 1 }, (_, index) => (first + index) * step);
}

/** A bar from the baseline to its value. */
const barPath = (x, width, base, end) => `M${x} ${base}V${end}H${x + width}V${base}Z`;

/** Drawn for text of the usual size. The browser then enlarges all of it, when its text is larger. */
function plot(table, figure, width) {
  const larger = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
  return drawPlot(table, figure, width / larger);
}

/** Bars, or lines whose axis covers the values without reaching for zero. */
function drawPlot(table, figure, width) {
  const lines = figure.dataset.hmChart === "line";
  const [head] = table.tHead.rows;
  const series = [...head.cells].slice(1);
  const rows = [...table.tBodies[0].rows];
  const values = rows.flatMap((row) => [...row.cells].slice(1).map(valueOf)).filter(Number.isFinite);
  const steps = values.length ? ticks(Math.min(...values), Math.max(...values), 4, !lines) : [0, 1];
  let number = new Intl.NumberFormat(localeOf(figure));
  const format = (value) => number.format(value).replace("-", "\u2212");
  // Millions and billions are written short when they would take the room from the chart.
  if (Math.max(...steps.map((step) => format(step).length)) * 9 > width / 4) {
    const short = new Intl.NumberFormat(localeOf(figure), { notation: "compact" });
    // Not when several steps would read the same.
    if (new Set(steps.map((step) => short.format(step))).size === steps.length) number = short;
  }

  const names = rows.map((row) => textOf(row.cells[0]));
  const longest = Math.max(...steps.map((step) => format(step).length));
  const left = longest * 9 + 8;
  const top = 8;
  const band = (width - left) / rows.length;
  const labels = names.map((name) => shorten(name, Math.max(band - 8, Math.min(140, (width - left) / 2))));
  // Labels that would run into each other take turns on lines below each other. With many
  // values, such as the days of a month, some are left out instead.
  const every = Math.ceil((Math.max(...labels.map(widthOf)) + 8) / band);
  const centreOf = (rowIndex) => left + band * (rowIndex + 0.5);
  // Moved in from the edge when it does not have room there.
  const placeOf = (rowIndex) => {
    const half = widthOf(labels[rowIndex]) / 2;
    return Math.max(half, Math.min(centreOf(rowIndex), width - half));
  };
  const apart = (one, other) => placeOf(other) - placeOf(one) >= (widthOf(labels[one]) + widthOf(labels[other])) / 2 + 8;
  let labelRows = !lines && rows.length <= 8 ? Math.min(every, rows.length) : 1;
  while (labelRows > 1 && labelRows < rows.length && !rows.every((_, index) => index + labelRows >= rows.length || apart(index, index + labelRows))) labelRows += 1;
  const height = HEIGHT + (labelRows - 1) * 16;
  const bottom = HEIGHT - 28;
  const low = steps[0];
  const high = steps.at(-1);
  const y = (value) => bottom - ((value - low) / (high - low)) * (bottom - top);
  const chart = svg("svg", { viewBox: `0 0 ${width} ${height}` });

  for (const step of steps) {
    chart.append(
      svg("line", { class: step === 0 ? "hm-chart__axis" : "hm-chart__grid", x1: left, x2: width, y1: y(step), y2: y(step) }),
      svg("text", { x: left - 8, y: y(step) + 4, "text-anchor": "end" }, format(step)),
    );
  }

  const gap = 2;
  const bar = Math.max(2, Math.min(24, (band * 0.7 - gap * (series.length - 1)) / series.length));
  const group = bar * series.length + gap * (series.length - 1);

  // A chosen row is drawn in full and the others paler.
  const chosen = rows.some((row) => "hmSelected" in row.dataset);

  if (lines) {
    series.forEach((heading, index) => {
      // An empty cell breaks the line.
      let path = "";
      let last;
      rows.forEach((row, rowIndex) => {
        const value = valueOf(row.cells[index + 1]);
        if (!Number.isFinite(value)) return (last = undefined);
        const joined = last === rowIndex - 1;
        path += `${joined ? "L" : "M"}${centreOf(rowIndex)} ${y(value)}${joined ? "" : "h0"}`;
        last = rowIndex;
      });
      chart.append(svg("path", { class: `hm-chart__line ${seriesClass(heading, series)}`, d: path }));
    });
  }

  rows.forEach((row, rowIndex) => {
    const centre = centreOf(rowIndex);
    const label = labels[rowIndex];
    const selected = "hmSelected" in row.dataset;
    if (labelRows > 1 || (rowIndex % every === 0 && (rowIndex === 0 || centre + widthOf(label) / 2 <= width + 1))) {
      const x = labelRows > 1 ? placeOf(rowIndex) : centre;
      chart.append(svg("text", { x, y: HEIGHT - 8 + (rowIndex % labelRows) * 16, "text-anchor": "middle", class: selected ? "hm-chart__selected" : "" }, label));
    }
    series.forEach((heading, index) => {
      const cell = row.cells[index + 1];
      if (!Number.isFinite(valueOf(cell))) return;
      const title = svg("title", {}, `${names[rowIndex]}, ${textOf(heading)}: ${textOf(cell)}`);
      if (lines) {
        chart.append(svg("circle", { class: "hm-chart__point", cx: centre, cy: y(valueOf(cell)), r: 10 }, title));
        return;
      }
      const x = centre - group / 2 + index * (bar + gap);
      chart.append(
        svg("path", { class: `hm-chart__mark ${seriesClass(heading, series)}${chosen && !selected ? " hm-chart__mark--other" : ""}`, d: barPath(x, bar, y(0), y(valueOf(cell))) }, title),
      );
    });
  });

  const legend = series.map((heading) =>
    html("li", "", html("span", `hm-chart__swatch ${hueClass(heading)}`), nameOf(heading)),
  );
  return series.length > 1 ? [html("ul", "hm-chart__legend", ...legend), chart] : [chart];
}

/** Drawn in the figure, or around the total in a disc on the page. */
function drawDonut(table, figure, disc) {
  const size = 200;
  const outer = disc ? 84 : 96;
  const inner = 64;
  const rows = [...table.tBodies[0].rows].map((row) => ({
    row,
    name: nameOf(row.cells[0]),
    label: textOf(row.cells[0]),
    text: textOf(row.cells[1]),
    value: Math.max(0, valueOf(row.cells[1]) || 0),
  }));
  const total = rows.reduce((sum, { value }) => sum + value, 0);
  const percent = new Intl.NumberFormat(localeOf(figure), { style: "percent", maximumFractionDigits: 0 });
  const chart = svg("svg", { viewBox: `0 0 ${size} ${size}` });
  const slices = rows.filter(({ value }) => value > 0);
  const point = (radius, angle) =>
    `${size / 2 + radius * Math.sin(angle)} ${size / 2 - radius * Math.cos(angle)}`;

  let angle = 0;
  for (const { row, label, text, value } of slices) {
    const sweep = (value / total) * 2 * Math.PI;
    // Half of a two pixel gap at each end of the slice.
    const pad = slices.length > 1 ? Math.min(1 / outer, sweep / 4) : 0.00001;
    const [from, to] = [angle + pad, angle + sweep - pad];
    const large = to - from > Math.PI ? 1 : 0;
    chart.append(
      svg(
        "path",
        {
          class: `hm-chart__mark ${hueClass(row)}`,
          d: `M${point(outer, from)}A${outer} ${outer} 0 ${large} 1 ${point(outer, to)}L${point(inner, to)}A${inner} ${inner} 0 ${large} 0 ${point(inner, from)}Z`,
        },
        svg("title", {}, `${label}: ${text}, ${percent.format(value / total)}`),
      ),
    );
    angle += sweep;
  }

  const { hmTotal, hmTotalLabel } = figure.dataset;
  if (hmTotal && !disc) {
    const text = svg("text", { class: "hm-chart__total", x: size / 2, y: size / 2 + (hmTotalLabel ? 0 : 7), "text-anchor": "middle" }, hmTotal);
    const room = (inner * 1.7) / (widthOf(hmTotal) * 1.6);
    if (room < 1) text.style.fontSize = `${Math.max(10, 20 * room)}px`;
    chart.append(text);
  }
  if (hmTotalLabel && !disc) {
    chart.append(svg("text", { x: size / 2, y: size / 2 + 20, "text-anchor": "middle" }, shorten(hmTotalLabel, inner * 1.6)));
  }

  const legend = rows.map(({ row, name, text, value }) =>
    html(
      "li",
      "",
      html("span", `hm-chart__swatch ${hueClass(row)}`),
      html("span", "hm-chart__legend-label", name),
      html("span", "hm-number", text),
      html("span", "hm-chart__percent", total ? percent.format(value / total) : "–"),
    ),
  );
  return [chart, html("ul", "hm-chart__legend", ...legend)];
}

export function initCharts(root) {
  for (const figure of findAll(root, "figure[data-hm-chart]")) {
    const table = figure.querySelector("table");
    if (!table?.tHead || !table.tBodies[0]?.rows.length || !once(figure, "chart")) continue;

    const graphic = html("div", "hm-chart__graphic");
    const data = figure.querySelector(".hm-chart__data");
    (data ?? table).before(graphic);

    if (figure.dataset.hmChart === "donut") {
      const disc = document.getElementById(figure.dataset.hmDisc);
      const [chart, legend] = drawDonut(table, figure, disc);
      if (disc) {
        chart.setAttribute("aria-hidden", "true");
        disc.append(chart);
        graphic.append(legend);
      } else {
        graphic.append(chart, legend);
      }
      hideDrawing(graphic);
      if (data) data.open = false;
      continue;
    }
    if (data) data.open = false;
    const draw = (width) => {
      const focused = [...graphic.querySelectorAll("a")].indexOf(document.activeElement);
      graphic.replaceChildren(...plot(table, figure, width));
      hideDrawing(graphic);
      if (focused >= 0) graphic.querySelectorAll("a")[focused].focus({ preventScroll: true });
    };
    let drawn = Math.round(graphic.getBoundingClientRect().width);
    if (drawn > 0) draw(drawn);
    new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      if (width === 0 || width === drawn) return;
      drawn = width;
      // Drawing changes the height, which must wait until the observer is done.
      requestAnimationFrame(() => draw(width));
    }).observe(graphic);
  }
}
