import { describe, expect, it } from "@jest/globals";

import { AngleUnits } from "../angle/angle-units";
import { FlexUnits } from "../flex/flex-units";
import { FrequencyUnits } from "../frequency/frequency-units";
import { LengthUnits } from "../length/length-units";
import { ResolutionUnits } from "../resolution/resolution-units";
import { TimeUnits } from "../time/time-units";
import { UNIT } from "../unit";
import { UnitTypeMap } from "../unit-type-map";

import { getUnitType } from "./get-unit-type";

describe("function getUnitType(unitLike)", () => {
  it("should map every supported unit in `UnitTypesMap`", () => {
    expect(UnitTypeMap.size).toBe(Object.values(UNIT).length);
  });

  it("should return the corresponding `UnitType` regardless of case", () => {
    for (const unit of AngleUnits) {
      expect(getUnitType(unit)).toBe("angle");
      expect(getUnitType(unit.toUpperCase())).toBe("angle");
    }

    for (const unit of FlexUnits) {
      expect(getUnitType(unit)).toBe("flex");
      expect(getUnitType(unit.toUpperCase())).toBe("flex");
    }

    for (const unit of FrequencyUnits) {
      expect(getUnitType(unit)).toBe("frequency");
      expect(getUnitType(unit.toUpperCase())).toBe("frequency");
    }

    for (const unit of LengthUnits) {
      expect(getUnitType(unit)).toBe("length");
      expect(getUnitType(unit.toUpperCase())).toBe("length");
    }

    for (const unit of ResolutionUnits) {
      expect(getUnitType(unit)).toBe("resolution");
      expect(getUnitType(unit.toUpperCase())).toBe("resolution");
    }

    for (const unit of TimeUnits) {
      expect(getUnitType(unit)).toBe("time");
      expect(getUnitType(unit.toUpperCase())).toBe("time");
    }
  });

  it("should return `null` for unknown strings", () => {
    expect(getUnitType("unknown")).toBeNull();
    expect(getUnitType("")).toBeNull();
  });
});
