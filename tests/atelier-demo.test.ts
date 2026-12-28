import { test } from "node:test";
import assert from "node:assert/strict";
import { GET } from "../src/app/[locale]/creative-studio/atelier/route";

test("Atelier demo serves the supplied standalone contact page and WeChat controls", async () => {
  const response = await GET(new Request("https://www.innovatexp.co/zh-hk/creative-studio/atelier"), {
    params: Promise.resolve({ locale: "zh-hk" }),
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type")!, /text\/html/);
  const html = await response.text();
  assert.match(html, /Contact \| Atelier A\+A partnership/);
  assert.match(html, /download-wechat-qr/);
  assert.match(html, /URL\.createObjectURL/);
  assert.match(html, /data-set-lang/);
  assert.match(html, /https:\/\/www\.atelieraplusapartnership\.com/);
});

test("Atelier demo rejects an unknown locale", async () => {
  const response = await GET(new Request("https://www.innovatexp.co/invalid/creative-studio/atelier"), {
    params: Promise.resolve({ locale: "invalid" }),
  });
  assert.equal(response.status, 404);
});
