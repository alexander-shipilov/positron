import { describe, expect, it } from "@jest/globals";

import { TermSet } from "@positron/term-set";

import type { Unit } from "../unit";
import type { UnitMatcher } from "../unit-matcher";
import { UNIT } from "../unit";

const units: Unit[] = Object.values(UNIT);

export function unitSetTests<TUnit extends Unit>(
  unitSet: UnitMatcher<TUnit>,
  expected: readonly Unit[],
): void {
  const expectedSet = new TermSet(expected);
  const expectedUnits = [...expectedSet];

  const nonMemberUnits: string[] = [
    ...units.filter((u) => !expectedSet.has(u)),
    "unknown",
    "",
  ];

  it("should contain all expected units", () => {
    expect([...unitSet]).toEqual(expectedUnits);
  });

  describe(".isUnit(value)", () => {
    it("should return `true` if `value` is a member unit in any case", () => {
      for (const unit of expectedUnits) {
        expect(unitSet.isUnit(unit)).toBe(true);
        expect(unitSet.isUnit(unit.toUpperCase())).toBe(true);
      }
    });

    it("should return `false` if `value` is not a member unit", () => {
      for (const other of nonMemberUnits) {
        expect(unitSet.isUnit(other)).toBe(false);
      }
    });
  });

  describe(".toUnit(value)", () => {
    it("should return the normalized lowercase unit if `value` is a member \
        unit in any case", () => {
      for (const unit of expectedUnits) {
        expect(unitSet.toUnit(unit)).toBe(unit);
        expect(unitSet.toUnit(unit.toUpperCase())).toBe(unit);
      }
    });

    it("should return `null` if `value` is not a member unit", () => {
      for (const other of nonMemberUnits) {
        expect(unitSet.toUnit(other)).toBeNull();
      }
    });
  });
}
