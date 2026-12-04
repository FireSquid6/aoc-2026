import { expect, test } from "bun:test";
import { Vec2 } from "./vec2";

test("arithmetic returns new vectors without changing its inputs", () => {
  const a = new Vec2(3, 4);
  const b = new Vec2(-1, 2);
  expect(a.add(b).toArray()).toEqual([2, 6]);
  expect(a.sub(b).toArray()).toEqual([4, 2]);
  expect(a.scale(-2).toArray()).toEqual([-6, -8]);
  expect(a.dot(b)).toBe(5);
  expect(a.cross(b)).toBe(10);
  expect(a.toArray()).toEqual([3, 4]);
  expect(b.toArray()).toEqual([-1, 2]);
});

test("lengths and distances", () => {
  const a = new Vec2(3, 4);
  const b = new Vec2(6, 8);
  expect(a.lengthSquared()).toBe(25);
  expect(a.length()).toBe(5);
  expect(a.distanceSquared(b)).toBe(25);
  expect(a.distance(b)).toBe(5);
  expect(a.manhattanDistance(b)).toBe(7);
  expect(b.manhattanDistance(a)).toBe(7);
  expect(a.distance(a)).toBe(0);
});

test("normalization handles both nonzero and zero vectors", () => {
  const unit = new Vec2(3, 4).normalize();
  expect(unit.x).toBeCloseTo(0.6);
  expect(unit.y).toBeCloseTo(0.8);
  expect(unit.length()).toBeCloseTo(1);
  expect(new Vec2(0, 0).normalize().toArray()).toEqual([0, 0]);
});

test("coordinate equality and string keys", () => {
  const a = new Vec2(-2, 3);
  const b = new Vec2(-2, 3);
  expect(a.equals(b)).toBe(true);
  expect(a.equals(new Vec2(3, -2))).toBe(false);
  expect(a.toString()).toBe("-2,3");
  expect(new Set([a.toString(), b.toString()]).size).toBe(1);
});
