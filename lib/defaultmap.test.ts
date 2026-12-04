import { expect, test } from "bun:test";
import { DefaultMap } from "./defaultmap";

test("supports a constant default and explicit values", () => {
  const map = new DefaultMap<string, number>(0);
  expect(map.get("missing")).toBe(0);
  map.set("missing", 5);
  expect(map.get("missing")).toBe(5);
});

test("creates a factory default once per key", () => {
  let calls = 0;
  const map = new DefaultMap<string, number[]>(() => {
    calls++;
    return [];
  });
  map.get("a").push(1);
  expect(map.get("a")).toEqual([1]);
  expect(calls).toBe(1);
  expect(map.get("b")).toEqual([]);
  expect(calls).toBe(2);
  expect(map.get("b")).not.toBe(map.get("a"));
});
