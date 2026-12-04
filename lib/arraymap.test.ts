import { expect, test } from "bun:test";
import { ArrayMap } from "./arraymap";

test("get(key).push creates independent arrays and returns their new length", () => {
  const map = new ArrayMap<string, number>();
  expect(map.get("a").push(1)).toBe(1);
  expect(map.get("a").push(2, 3)).toBe(3);
  expect(map.get("b").push(4)).toBe(1);
  expect(map.get("a")).toEqual([1, 2, 3]);
  expect(map.get("b")).toEqual([4]);
});

test("get creates and retains an empty array for each missing key", () => {
  const map = new ArrayMap<object, number>();
  const key = {};
  const values = map.get(key);
  expect(values).toEqual([]);
  expect(map.has(key)).toBe(true);
  expect(map.get(key)).toBe(values);
  expect(map.get({})).not.toBe(values);
});

test("stored arrays support native array operations", () => {
  const map = new ArrayMap<string, number>([["a", [3, 1, 2]]]);
  const values = map.get("a");
  expect(values.map(value => value * 2)).toEqual([6, 2, 4]);
  expect(values.filter(value => value > 1)).toEqual([3, 2]);
  expect(values.reduce((sum, value) => sum + value, 0)).toBe(6);
  values.sort();
  expect(values.splice(1, 1, 4)).toEqual([2]);
  expect(values.pop()).toBe(3);
  expect(map.get("a")).toEqual([1, 4]);
  expect([...map]).toEqual([["a", [1, 4]]]);
  map.set("b", [5]);
  expect(map.delete("b")).toBe(true);
  map.clear();
  expect(map.size).toBe(0);
});
