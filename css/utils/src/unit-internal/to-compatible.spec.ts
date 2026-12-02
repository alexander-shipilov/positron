import { describe, expect, it } from "@jest/globals";

import { UNIT } from "../unit";

import { toCompatible } from "./to-compatible";

describe("function toCompatible(value, unit)", () => {
  it("should convert canonical values into the specified compatible unit \
      regardless of case", () => {
    expect(toCompatible(96, UNIT.In)).toEqual([1, UNIT.In]);
    expect(toCompatible(192, "IN")).toEqual([2, UNIT.In]);
    expect(toCompatible(180, UNIT.Turn)).toEqual([0.5, UNIT.Turn]);
    expect(toCompatible(2000, "kHz")).toEqual([2, UNIT.Khz]);
    expect(toCompatible(0.5, UNIT.Ms)).toEqual([500, UNIT.Ms]);
    expect(toCompatible(1, UNIT.Dpi)).toEqual([96, UNIT.Dpi]);
  });

  it("should throw `TypeError` if `unit` is not a compatible unit", () => {
    expect(() => toCompatible(10, UNIT.Em)).toThrow(TypeError);
    expect(() => toCompatible(10, "unknown")).toThrow(TypeError);
  });
});
