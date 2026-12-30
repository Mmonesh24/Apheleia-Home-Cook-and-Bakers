import { test } from "node:test";
import assert from "node:assert/strict";
import {
  cartTotals,
  statuses,
  delivery,
  pickup,
  products,
} from "../src/data.js";
import { statSync } from "node:fs";
test("a mixed cart charges delivery once and switches to free pickup", () => {
  const cart = { saffron: 1, brownies: 2 };
  const order = cartTotals(cart, {}, delivery);
  assert.equal(order.count, 3);
  assert.equal(order.total, 2219);
  assert.equal(cartTotals(cart, {}, pickup).total, 2170);
});
test("a stock change blocks checkout until the sold-out line is removed", () => {
  const stock = { saffron: true };
  const blocked = cartTotals({ saffron: 1, biryani: 1 }, stock, delivery);
  assert.equal(blocked.ready, false);
  assert.equal(blocked.lines.filter((p) => p.blocked).length, 1);
  const valid = cartTotals({ saffron: 0, biryani: 1 }, stock, delivery);
  assert.equal(valid.ready, true);
  assert.equal(valid.total, 369);
});
test("an empty cart has no fees or payment", () => {
  const empty = cartTotals({ brownies: 0 }, {}, delivery);
  assert.equal(empty.total, 0);
  assert.equal(empty.ready, false);
});
test("pickup orders cannot be sent out for delivery", () => {
  assert.equal(statuses(pickup)[2], "Ready for pickup");
  assert.equal(statuses(delivery)[2], "Out for delivery");
});
test("all menu photos are packaged locally", () => {
  for (const p of products)
    assert.ok(statSync("public/" + p.image).size > 5000, p.name);
});
