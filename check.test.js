import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const { fixed, by_state } = JSON.parse(fs.readFileSync(new URL("./land-units.json", import.meta.url), "utf8"));
const size = Object.fromEntries(fixed.map((u) => [u.unit, u.sq_ft]));

test("the fixed units add up", () => {
  assert.equal(size.guntha * 40, size.acre);
  assert.equal(+(size.cent * 100).toFixed(6), size.acre);
  assert.equal(size.kanal * 8, size.acre);
  assert.equal(size.marla * 20, size.kanal);
  assert.ok(Math.abs(size.hectare - size.sq_m * 10000) < 0.01);
});

test("a bigha is as many small units as it says", () => {
  for (const u of by_state) {
    const [, n, part] = u.made_of.match(/^(\d+) (\w+)$/) ?? [];
    if (!n) continue;
    const small = by_state.find((x) => x.state === u.state && x.unit === part)?.sq_ft ?? size[part];
    if (small) assert.equal(+(small * n).toFixed(4), u.sq_ft, u.state + " " + u.unit);
  }
});

test("every row has a source and a size in square metres", () => {
  for (const u of by_state) {
    assert.match(u.source, /^https:/);
    assert.ok(Math.abs(u.sq_m - u.sq_ft * 0.09290304) < 0.001);
  }
});
