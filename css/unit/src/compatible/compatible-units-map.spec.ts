import { describe, expect, it } from "@jest/globals";

import { CanonicalUnits } from "../canonical/canonical-units";
import { UNIT } from "../unit";

import { CompatibleUnits } from "./compatible-units";
import { CompatibleUnitsMap } from "./compatible-units-map";

describe("constant CompatibleUnitsMap", () => {
  it("should define a positive ratio and canonical unit for every compatible \
      unit", () => {
    expect([...CompatibleUnitsMap.keys()].sort()).toEqual(
      [...CompatibleUnits].sort(),
    );

    for (const unit of CompatibleUnits) {
      const dimension = CompatibleUnitsMap.get(unit);

      expect(dimension).not.toBeUndefined();

      if (dimension) {
        expect(dimension[0]).toBeGreaterThan(0);
        expect(CanonicalUnits.isUnit(dimension[1])).toBe(true);
      }
    }
  });

  it("should map every canonical unit to ratio `1` with itself", () => {
    for (const canonical of CanonicalUnits) {
      expect(CompatibleUnitsMap.get(canonical)).toEqual([1, canonical]);
    }
  });

  it("should define accurate conversion factors", () => {
    // Length
    expect(CompatibleUnitsMap.get(UNIT.In)).toEqual([96, UNIT.Px]);
    expect(CompatibleUnitsMap.get(UNIT.Cm)).toEqual([96 / 2.54, UNIT.Px]);
    expect(CompatibleUnitsMap.get(UNIT.Mm)).toEqual([96 / 2.54 / 10, UNIT.Px]);
    expect(CompatibleUnitsMap.get(UNIT.Q)).toEqual([96 / 2.54 / 40, UNIT.Px]);
    expect(CompatibleUnitsMap.get(UNIT.Pc)).toEqual([96 / 6, UNIT.Px]);
    expect(CompatibleUnitsMap.get(UNIT.Pt)).toEqual([96 / 72, UNIT.Px]);

    // Angle
    expect(CompatibleUnitsMap.get(UNIT.Turn)).toEqual([360, UNIT.Deg]);
    expect(CompatibleUnitsMap.get(UNIT.Grad)).toEqual([360 / 400, UNIT.Deg]);
    expect(CompatibleUnitsMap.get(UNIT.Rad)).toEqual([180 / Math.PI, UNIT.Deg]);

    // Frequency
    expect(CompatibleUnitsMap.get(UNIT.Khz)).toEqual([1000, UNIT.Hz]);

    // Resolution
    expect(CompatibleUnitsMap.get(UNIT.Dpi)).toEqual([1 / 96, UNIT.Dppx]);
    expect(CompatibleUnitsMap.get(UNIT.Dpcm)).toEqual([2.54 / 96, UNIT.Dppx]);
    expect(CompatibleUnitsMap.get(UNIT.X)).toEqual([1, UNIT.Dppx]);

    // Time
    expect(CompatibleUnitsMap.get(UNIT.Ms)).toEqual([0.001, UNIT.S]);
  });
});
