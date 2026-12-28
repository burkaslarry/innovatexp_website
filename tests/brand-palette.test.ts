import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync("src/app/globals.css", "utf8");

test("brand colours match the company logo and primary CTAs use dark text", () => {
  const logo = readFileSync("public/innovatexp_color_no_bg_black.svg", "utf8");
  for (const colour of ["#00ff8f", "#00a1ff"]) {
    assert.ok(logo.includes(`stop-color="${colour}"`));
    assert.ok(css.includes(colour));
  }
  assert.match(css, /--btn-primary-bg: linear-gradient\(90deg, #00ff8f 0%, #00a1ff 100%\)/);
  assert.match(css, /--btn-primary-fg: #061b2c/);
});

test("editorial pages override legacy brown surfaces without modifying the standalone demo", () => {
  const palette = css.split(":is(.atelier-home, .atelier-site) {")[1].split("}")[0];
  assert.match(palette, /--bg-primary: #ffffff/);
  assert.match(palette, /--brand-primary: #006eae/);
  assert.doesNotMatch(palette, /#6f5436|#f7f4ee|#251f19/);
  assert.ok(css.includes('[class~="bg-[#e6dccd]"] { background-color: #eaf7ff; }'));
  const html = readFileSync("atelier-contact-combined.html", "utf8");
  assert.doesNotMatch(html, /globals\.css|atelier-home|atelier-site/);
});
