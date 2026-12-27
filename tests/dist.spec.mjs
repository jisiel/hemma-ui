import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const manifest = JSON.parse(read("dist/manifest.json"));

test("dist matches its manifest and the package version", () => {
  expect(manifest.version).toBe(JSON.parse(read("package.json")).version);
  for (const [path, hash] of Object.entries(manifest.files)) {
    expect(createHash("sha256").update(read(`dist/${path}`)).digest("hex"), path).toBe(hash);
  }
});

test("dist refers to no other server", () => {
  for (const path of Object.keys(manifest.files).filter((file) => /\.(css|js|svg)$/.test(file))) {
    const urls = read(`dist/${path}`).toString().match(/(?:https?:)?\/\/[\w.-]+\.\w+[^\s"')]*/g) ?? [];
    expect(urls.filter((url) => !url.includes("www.w3.org/")), path).toEqual([]);
  }
});
