const test = require("node:test");
const assert = require("node:assert");
const devices = require("../public/device-catalog.json");

test("device catalogue contains at least 500 distinct models across multiple brands", () => {
  assert.ok(devices.length >= 500, `Expected at least 500 models, got ${devices.length}`);
  assert.ok(new Set(devices.map(d => d.name.toLowerCase())).size >= 500);
  assert.ok(new Set(devices.map(d => d.brand)).size >= 15);
});

test("every catalogue entry has a brand, model and display name", () => {
  for (const d of devices) {
    assert.ok(typeof d.brand === "string" && d.brand.length > 0);
    assert.ok(typeof d.model === "string" && d.model.length > 0);
    assert.ok(typeof d.name === "string" && d.name.length > 0);
    assert.strictEqual(typeof d.specsAvailable, "boolean");
  }
});

test("Redmi Note 15 4G is included as the known hardware preset", () => {
  assert.ok(devices.some(d => d.name === "Xiaomi Redmi Note 15 4G" && d.specsAvailable));
});
