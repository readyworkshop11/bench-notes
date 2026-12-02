const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readLoad, needleDegrees } = require("./bench.js");

test("a fixed 12 V source drives the four expected currents", () => {
  for (const [ohms, amps] of [[3, 4], [6, 2], [12, 1], [24, 0.5]]) {
    assert.deepEqual(readLoad(ohms), { volts: 12, ohms, amperes: amps });
  }
});
test("doubling the load halves the current", () => {
  for (const ohms of [3, 6, 12]) assert.equal(readLoad(2 * ohms).amperes, readLoad(ohms).amperes / 2);
});
test("the needle crosses the centre at 2 A", () => {
  assert.deepEqual([0, 1, 2, 3, 4].map(needleDegrees), [-58, -29, 0, 29, 58]);
});
test("out-of-range readings and loads are rejected", () => {
  for (const value of [0, -1, Infinity, NaN, "12", 14]) assert.throws(() => readLoad(value), RangeError);
  for (const value of [-0.1, 4.01, NaN]) assert.throws(() => needleDegrees(value), RangeError);
});
