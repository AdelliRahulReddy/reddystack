import assert from "node:assert/strict";
import test from "node:test";
import { isTrackingOff } from "./trackingOptOut.ts";

const memory = () => {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
};

test("automated browsers are never counted", () => {
  assert.equal(isTrackingOff("", memory(), true), true);
});

test("?notrack opts a device out until ?track", () => {
  const storage = memory();
  assert.equal(isTrackingOff("", storage, false), false);
  assert.equal(isTrackingOff("?notrack", storage, false), true);
  assert.equal(isTrackingOff("?utm_source=x", storage, false), true);
  assert.equal(isTrackingOff("?track", storage, false), false);
});

test("blocked storage still honours the link on that page", () => {
  const broken = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); }, removeItem: () => {} };
  assert.equal(isTrackingOff("?notrack", broken, false), true);
  assert.equal(isTrackingOff("", broken, false), false);
  assert.equal(isTrackingOff("?notrack", null, false), true);
});
