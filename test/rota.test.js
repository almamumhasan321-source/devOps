import test from "node:test";
import assert from "node:assert/strict";
import { findClashes, hoursWorked } from "../src/rota.js";

const early = { person: "Ana", start: "2027-01-04T08:00Z", end: "2027-01-04T12:00Z" };
const late = { person: "Ana", start: "2027-01-04T12:00Z", end: "2027-01-04T18:00Z" };
const overlap = { person: "Ana", start: "2027-01-04T11:00Z", end: "2027-01-04T13:00Z" };

test("adds up the hours for one person", () => {
  assert.equal(hoursWorked([early, late], "Ana"), 10);
});

test("back-to-back shifts are not a clash", () => {
  assert.deepEqual(findClashes([early, late]), []);
});

test("overlapping shifts are a clash", () => {
  assert.deepEqual(findClashes([early, overlap]), [[0, 1]]);
});

test("two people may work the same hours", () => {
  assert.deepEqual(findClashes([early, { ...early, person: "Ben" }]), []);
});
