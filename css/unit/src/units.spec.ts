import { describe, expect, it } from "@jest/globals";

import { unitSetTests } from "./__tests__/unit-set-tests";
import { AngleUnits } from "./angle/angle-units";
import { CanonicalUnits } from "./canonical/canonical-units";
import { CompatibleUnits } from "./compatible/compatible-units";
import { FlexUnits } from "./flex/flex-units";
import { FrequencyUnits } from "./frequency/frequency-units";
import { LengthUnits } from "./length/length-units";
import { ResolutionUnits } from "./resolution/resolution-units";
import { TimeUnits } from "./time/time-units";
import { UNIT } from "./unit";
import { Units } from "./units";

describe("constant Units", () => {
  unitSetTests(Units, [
    ...AngleUnits,
    ...FlexUnits,
    ...FrequencyUnits,
    ...LengthUnits,
    ...ResolutionUnits,
    ...TimeUnits,
  ]);

  describe(".areCompatibleUnits(unitLike1, unitLike2)", () => {
    it("should delegate compatibility checks for units in any case", () => {
      expect(Units.areCompatibleUnits(UNIT.Px, UNIT.In)).toBe(true);
      expect(Units.areCompatibleUnits("DEG", "turn")).toBe(true);
      expect(Units.areCompatibleUnits(UNIT.Em, UNIT.Em)).toBe(true);
      expect(Units.areCompatibleUnits(UNIT.Px, UNIT.Deg)).toBe(false);
    });
  });

  describe(".compare(dimension1, dimension2)", () => {
    it("should compare compatible dimensions and return `NaN` for \
        incompatible ones", () => {
      expect(Units.compare([96, UNIT.Px], [1, UNIT.In])).toBe(0);
      expect(Units.compare([50, UNIT.Px], [1, UNIT.In])).toBe(-1);
      expect(Units.compare([2, UNIT.In], [96, UNIT.Px])).toBe(1);
      expect(Units.compare([10, UNIT.Px], [10, UNIT.Deg])).toBeNaN();
    });
  });

  describe(".getCanonicalUnit(unitLike)", () => {
    it("should resolve the canonical unit for compatible units and `null` \
        otherwise", () => {
      expect(Units.getCanonicalUnit(UNIT.In)).toBe(UNIT.Px);
      expect(Units.getCanonicalUnit("KHZ")).toBe(UNIT.Hz);
      expect(Units.getCanonicalUnit(UNIT.Em)).toBeNull();
      expect(Units.getCanonicalUnit("unknown")).toBeNull();
    });
  });

  describe(".isAngleUnit(maybeUnit)", () => {
    it("should return `true` only for `<angle>` units", () => {
      for (const unit of AngleUnits) {
        expect(Units.isAngleUnit(unit)).toBe(true);
        expect(Units.isAngleUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isAngleUnit(UNIT.Px)).toBe(false);
      expect(Units.isAngleUnit("unknown")).toBe(false);
    });
  });

  describe(".isCanonicalUnit(maybeUnit)", () => {
    it("should return `true` only for canonical units", () => {
      for (const unit of CanonicalUnits) {
        expect(Units.isCanonicalUnit(unit)).toBe(true);
        expect(Units.isCanonicalUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isCanonicalUnit(UNIT.In)).toBe(false);
      expect(Units.isCanonicalUnit(UNIT.Em)).toBe(false);
    });
  });

  describe(".isCompatibleUnit(maybeUnit)", () => {
    it("should return `true` for all compatible units including non-canonical \
        ones", () => {
      for (const unit of CompatibleUnits) {
        expect(Units.isCompatibleUnit(unit)).toBe(true);
        expect(Units.isCompatibleUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isCompatibleUnit(UNIT.Em)).toBe(false);
      expect(Units.isCompatibleUnit(UNIT.Fr)).toBe(false);
      expect(Units.isCompatibleUnit("unknown")).toBe(false);
    });
  });

  describe(".isFlexUnit(maybeUnit)", () => {
    it("should return `true` only for `<flex>` units", () => {
      for (const unit of FlexUnits) {
        expect(Units.isFlexUnit(unit)).toBe(true);
        expect(Units.isFlexUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isFlexUnit(UNIT.Px)).toBe(false);
    });
  });

  describe(".isFrequencyUnit(maybeUnit)", () => {
    it("should return `true` only for `<frequency>` units", () => {
      for (const unit of FrequencyUnits) {
        expect(Units.isFrequencyUnit(unit)).toBe(true);
        expect(Units.isFrequencyUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isFrequencyUnit(UNIT.Px)).toBe(false);
    });
  });

  describe(".isLengthUnit(maybeUnit)", () => {
    it("should return `true` only for `<length>` units", () => {
      for (const unit of LengthUnits) {
        expect(Units.isLengthUnit(unit)).toBe(true);
        expect(Units.isLengthUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isLengthUnit(UNIT.Deg)).toBe(false);
    });
  });

  describe(".isResolutionUnit(maybeUnit)", () => {
    it("should return `true` only for `<resolution>` units", () => {
      for (const unit of ResolutionUnits) {
        expect(Units.isResolutionUnit(unit)).toBe(true);
        expect(Units.isResolutionUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isResolutionUnit(UNIT.Px)).toBe(false);
    });
  });

  describe(".isTimeUnit(maybeUnit)", () => {
    it("should return `true` only for `<time>` units", () => {
      for (const unit of TimeUnits) {
        expect(Units.isTimeUnit(unit)).toBe(true);
        expect(Units.isTimeUnit(unit.toUpperCase())).toBe(true);
      }

      expect(Units.isTimeUnit(UNIT.Px)).toBe(false);
    });
  });

  describe(".toCanonical(value, unitLike)", () => {
    it("should convert compatible dimensions to canonical units and throw \
        `TypeError` for incompatible ones", () => {
      expect(Units.toCanonical(1, UNIT.In)).toEqual([96, UNIT.Px]);
      expect(Units.toCanonical(500, "MS")).toEqual([0.5, UNIT.S]);
      expect(() => Units.toCanonical(10, UNIT.Em)).toThrow(TypeError);
    });
  });

  describe(".toCompatible(value, unitLike)", () => {
    it("should convert canonical values to target compatible units and throw \
        `TypeError` for incompatible ones", () => {
      expect(Units.toCompatible(96, UNIT.In)).toEqual([1, UNIT.In]);
      expect(Units.toCompatible(0.5, "MS")).toEqual([500, UNIT.Ms]);
      expect(() => Units.toCompatible(10, UNIT.Em)).toThrow(TypeError);
    });
  });
});
