import { describe, expect, it } from "@jest/globals";

import { UNIT } from "../unit";

import { areCompatibleUnits } from "./are-compatible-units";

describe("function areCompatibleUnits(unitLike1, unitLike2)", () => {
  it("should return `true` for identical units including relative ones", () => {
    expect(areCompatibleUnits(UNIT.Px, UNIT.Px)).toBe(true);
    expect(areCompatibleUnits(UNIT.Em, UNIT.Em)).toBe(true);
    expect(areCompatibleUnits(UNIT.Vw, UNIT.Vw)).toBe(true);
    expect(areCompatibleUnits(UNIT.Fr, UNIT.Fr)).toBe(true);
  });

  it("should return `true` for identical non-unit strings", () => {
    expect(areCompatibleUnits("foo", "foo")).toBe(true);
    expect(areCompatibleUnits("", "")).toBe(true);
  });

  it("should return `true` for different compatible units sharing the same \
      canonical unit", () => {
    expect(areCompatibleUnits(UNIT.Px, UNIT.In)).toBe(true);
    expect(areCompatibleUnits(UNIT.Cm, UNIT.Pt)).toBe(true);
    expect(areCompatibleUnits(UNIT.Deg, UNIT.Turn)).toBe(true);
    expect(areCompatibleUnits(UNIT.Grad, UNIT.Rad)).toBe(true);
    expect(areCompatibleUnits(UNIT.Hz, UNIT.Khz)).toBe(true);
    expect(areCompatibleUnits(UNIT.Dpi, UNIT.X)).toBe(true);
    expect(areCompatibleUnits(UNIT.Ms, UNIT.S)).toBe(true);
  });

  it("should handle uppercase and mixed-case compatible unit identifiers", () => {
    expect(areCompatibleUnits("PX", "IN")).toBe(true);
    expect(areCompatibleUnits("px", "PX")).toBe(true);
    expect(areCompatibleUnits("kHz", "hz")).toBe(true);
    expect(areCompatibleUnits("Deg", "TURN")).toBe(true);
  });

  it("should return `false` for units from different canonical categories", () => {
    expect(areCompatibleUnits(UNIT.Px, UNIT.Deg)).toBe(false);
    expect(areCompatibleUnits(UNIT.Hz, UNIT.S)).toBe(false);
    expect(areCompatibleUnits(UNIT.Dpi, UNIT.Px)).toBe(false);
  });

  it("should return `false` for different relative or incompatible units", () => {
    expect(areCompatibleUnits(UNIT.Em, UNIT.Rem)).toBe(false);
    expect(areCompatibleUnits(UNIT.Vw, UNIT.Vh)).toBe(false);
    expect(areCompatibleUnits(UNIT.Em, UNIT.Px)).toBe(false);
    expect(areCompatibleUnits(UNIT.Fr, UNIT.Px)).toBe(false);
  });

  it("should return `false` for unknown strings or case-mismatched relative units", () => {
    expect(areCompatibleUnits("foo", "bar")).toBe(false);
    expect(areCompatibleUnits("foo", "FOO")).toBe(false);
    expect(areCompatibleUnits("foo", UNIT.Px)).toBe(false);
    expect(areCompatibleUnits(UNIT.Px, "foo")).toBe(false);
    expect(areCompatibleUnits("", UNIT.Px)).toBe(false);
    expect(areCompatibleUnits(UNIT.Em, "EM")).toBe(false);
  });
});
