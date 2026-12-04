import { describe, expect, it } from "@jest/globals";

import { UNIT } from "../unit";

import { getCanonicalUnit } from "./get-canonical-unit";

describe("function getCanonicalUnit(unit)", () => {
  it("should return the corresponding canonical unit for compatible units", () => {
    expect(getCanonicalUnit(UNIT.In)).toBe(UNIT.Px);
    expect(getCanonicalUnit(UNIT.Cm)).toBe(UNIT.Px);
    expect(getCanonicalUnit(UNIT.Grad)).toBe(UNIT.Deg);
    expect(getCanonicalUnit(UNIT.Rad)).toBe(UNIT.Deg);
    expect(getCanonicalUnit(UNIT.Khz)).toBe(UNIT.Hz);
    expect(getCanonicalUnit(UNIT.Dpi)).toBe(UNIT.Dppx);
    expect(getCanonicalUnit(UNIT.X)).toBe(UNIT.Dppx);
    expect(getCanonicalUnit(UNIT.Ms)).toBe(UNIT.S);
  });

  it("should return the unit itself if it is already canonical", () => {
    expect(getCanonicalUnit(UNIT.Px)).toBe(UNIT.Px);
    expect(getCanonicalUnit(UNIT.Deg)).toBe(UNIT.Deg);
    expect(getCanonicalUnit(UNIT.Hz)).toBe(UNIT.Hz);
    expect(getCanonicalUnit(UNIT.Dppx)).toBe(UNIT.Dppx);
    expect(getCanonicalUnit(UNIT.S)).toBe(UNIT.S);
  });

  it("should return `null` for relative or non-compatible units", () => {
    expect(getCanonicalUnit(UNIT.Em)).toBeNull();
    expect(getCanonicalUnit(UNIT.Rem)).toBeNull();
    expect(getCanonicalUnit(UNIT.Vh)).toBeNull();
    expect(getCanonicalUnit(UNIT.Cqw)).toBeNull();
    expect(getCanonicalUnit(UNIT.Fr)).toBeNull();
  });
});
