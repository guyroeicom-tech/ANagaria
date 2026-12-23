// node --test frontend/js  (also run by backend/tests/test_frontend_js.py)
import assert from "node:assert/strict";
import test from "node:test";
import { clothesLayout } from "./geometry.js";

test("a standard cell is half full: some shirts, one towel stack", () => {
  const l = clothesLayout(800, 1000, 400);
  assert.equal(l.shirts, 4);
  assert.equal(l.shirtLength, 700);
  assert.equal(l.stacks, 1);
  assert.equal(l.towels, 2);
  assert.equal(clothesLayout(1400, 1000, 400).stacks, 2);
});

test("shirts never reach below the hanging space", () => {
  const l = clothesLayout(800, 600, 400);
  assert.ok(l.shirtLength + 160 <= 600);
});

test("tight spaces get nothing rather than clothes through the wood", () => {
  assert.equal(clothesLayout(800, 300, 400).shirts, 0);
  assert.equal(clothesLayout(800, 1000, 60).towels, 0);
  assert.equal(clothesLayout(300, 1000, 400).stacks, 0);
  assert.equal(clothesLayout(20, 1000, 400).shirts, 0);
});
