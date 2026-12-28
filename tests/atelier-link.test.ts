import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtelierWebsiteLink } from "../src/components/AtelierWebsiteLink";

test("Atelier footer link opens the supplied website safely in a new tab", () => {
  const html = renderToStaticMarkup(createElement(AtelierWebsiteLink));
  assert.match(html, /href="https:\/\/atelieraplusapartnership\.com\/"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, />Atelier A\+A partnership<\/a>/);
});
