import { expect, test } from "bun:test";
import { ACT_COUNT } from "./acts";
import { actCenter, actLocal, actWeight, handoff } from "./phase";

test("act centres span 0→1 evenly", () => {
  expect(actCenter(0)).toBeCloseTo(0);
  expect(actCenter(ACT_COUNT - 1)).toBeCloseTo(1);
});

test("each act's weight peaks at its own centre and is zero at a neighbour's", () => {
  expect(actWeight(actCenter(1), 1)).toBeCloseTo(1);
  expect(actWeight(actCenter(0), 1)).toBeCloseTo(0);
  expect(actWeight(actCenter(2), 1)).toBeCloseTo(0);
});

test("neighbouring acts cross-fade around their midpoint", () => {
  const mid = (actCenter(0) + actCenter(1)) / 2;
  expect(actWeight(mid, 0)).toBeGreaterThan(0.3);
  expect(actWeight(mid, 0)).toBeLessThan(0.7);
  expect(actWeight(mid, 0)).toBeCloseTo(actWeight(mid, 1));
});

test("handoff runs 0→1 from one act's centre to the next", () => {
  expect(handoff(actCenter(0), 0)).toBeCloseTo(0);
  expect(handoff(actCenter(1), 0)).toBeCloseTo(1);
});

test("actLocal is clamped to 0→1", () => {
  expect(actLocal(-1, 0)).toBe(0);
  expect(actLocal(2, ACT_COUNT - 1)).toBe(1);
});
