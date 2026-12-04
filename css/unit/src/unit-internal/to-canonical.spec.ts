import { describe, expect, it } from "@jest/globals";

import { UNIT } from "../unit";

import { toCanonical } from "./to-canonical";

describe("function toCanonical", () => {
  it("should convert compatible units to their canonical unit regardless of \
      case", () => {
    expect(toCanonical(1, UNIT.In)).toEqual([96, UNIT.Px]);
    expect(toCanonical(2, "IN")).toEqual([192, UNIT.Px]);
    expect(toCanonical(0.5, UNIT.Turn)).toEqual([180, UNIT.Deg]);
    expect(toCanonical(2, "kHz")).toEqual([2000, UNIT.Hz]);
    expect(toCanonical(500, UNIT.Ms)).toEqual([0.5, UNIT.S]);
    expect(toCanonical(96, UNIT.Dpi)).toEqual([1, UNIT.Dppx]);
  });

  it("should throw `TypeError` if `unit` is not a compatible unit", () => {
    expect(() => toCanonical(10, UNIT.Em)).toThrow(TypeError);
    expect(() => toCanonical(10, "unknown")).toThrow(TypeError);
  });
});
