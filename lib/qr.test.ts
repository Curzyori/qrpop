import { test } from "node:test";
import assert from "node:assert/strict";
import { toId, parseUrl, ID_RE } from "./qr.ts";

test("toId is deterministic and matches ID_RE", () => {
  const a = toId("https://example.com/");
  assert.equal(a, toId("https://example.com/"));
  assert.notEqual(a, toId("https://example.com/x"));
  assert.match(a, ID_RE);
});

test("parseUrl accepts http(s) and normalizes", () => {
  assert.equal(parseUrl(" https://Example.com "), "https://example.com/");
  assert.equal(parseUrl("http://a.b/c?d=1"), "http://a.b/c?d=1");
});

test("parseUrl rejects bad input", () => {
  for (const bad of ["javascript:alert(1)", "data:text/html,x", "ftp://a.b", "not a url", "", 42, null, "https://a.b/" + "x".repeat(3000)]) {
    assert.equal(parseUrl(bad), null, String(bad).slice(0, 30));
  }
  assert.equal(parseUrl("https://qrpop.vercel.app/abc", "qrpop.vercel.app"), null);
});
