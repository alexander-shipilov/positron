import { describe, expect, it } from "@jest/globals";

import { UNIT } from "../unit";

import { compare } from "./compare";

describe("function compare(value1, value2)", () => {
  it("should return `0` if dimensions with compatible units are equal", () => {
    expect(compare([96, UNIT.Px], [1, UNIT.In])).toBe(0);
    expect(compare([360, UNIT.Deg], [1, UNIT.Turn])).toBe(0);
    expect(compare([1000, UNIT.Ms], [1, UNIT.S])).toBe(0);
    expect(compare([-0, UNIT.Px], [0, UNIT.Px])).toBe(0);
  });

  it("should handle uppercase unit identifiers", () => {
    expect(compare([96, "PX"], [1, "IN"])).toBe(0);
    expect(compare([2, "kHz"], [500, "HZ"])).toBe(1);
  });

  it("should return a negative number if `value1` is less than `value2`", () => {
    expect(compare([50, UNIT.Px], [1, UNIT.In])).toBe(-1);
    expect(compare([180, UNIT.Deg], [1, UNIT.Turn])).toBe(-1);
    expect(compare([-Infinity, UNIT.Px], [100, UNIT.Px])).toBe(-1);
  });

  it("should return a positive number if `value1` is greater than `value2`", () => {
    expect(compare([150, UNIT.Px], [1, UNIT.In])).toBe(1);
    expect(compare([2, UNIT.Khz], [500, UNIT.Hz])).toBe(1);
    expect(compare([Infinity, UNIT.Px], [100, UNIT.Px])).toBe(1);
  });

  it("should return `NaN` if any numeric value is `NaN` or both are identical \
      infinities", () => {
    expect(compare([Number.NaN, UNIT.Px], [10, UNIT.Px])).toBeNaN();
    expect(compare([10, UNIT.Px], [Number.NaN, UNIT.Px])).toBeNaN();
    expect(compare([Infinity, UNIT.Px], [Infinity, UNIT.In])).toBeNaN();
  });

  it("should return `NaN` if dimensions belong to different canonical \
      categories", () => {
    expect(compare([10, UNIT.Px], [10, UNIT.Deg])).toBeNaN();
    expect(compare([1, UNIT.S], [1, UNIT.Hz])).toBeNaN();
  });

  it("should return `NaN` if any dimension uses a relative or incompatible \
      unit", () => {
    expect(compare([10, UNIT.Em], [10, UNIT.Px])).toBeNaN();
    expect(compare([10, UNIT.Px], [10, UNIT.Em])).toBeNaN();
    expect(compare([10, UNIT.Em], [10, UNIT.Em])).toBeNaN();
    expect(compare([10, UNIT.Vw], [10, UNIT.Vh])).toBeNaN();
  });

  it("should return `NaN` if any dimension uses a non-unit", () => {
    expect(compare([10, "foo"], [10, UNIT.Px])).toBeNaN();
    expect(compare([10, UNIT.Px], [10, "foo"])).toBeNaN();
    expect(compare([10, "foo"], [10, "foo"])).toBeNaN();
  });

  it("should return `NaN` if the first value is `NaN`", () => {
    expect(compare([Number.NaN, UNIT.Px], [10, UNIT.Px])).toBeNaN();
    expect(compare([Number.NaN, UNIT.Px], [1, UNIT.In])).toBeNaN();
    expect(compare([Number.NaN, UNIT.Deg], [1, UNIT.Turn])).toBeNaN();
  });

  it("should return `NaN` if the second value is `NaN`", () => {
    expect(compare([10, UNIT.Px], [Number.NaN, UNIT.Px])).toBeNaN();
    expect(compare([1, UNIT.In], [Number.NaN, UNIT.Px])).toBeNaN();
    expect(compare([1, UNIT.S], [Number.NaN, UNIT.Ms])).toBeNaN();
  });

  it("should return `NaN` if both values are `NaN`", () => {
    expect(compare([Number.NaN, UNIT.Px], [Number.NaN, UNIT.Px])).toBeNaN();
    expect(compare([Number.NaN, UNIT.Px], [Number.NaN, UNIT.In])).toBeNaN();
  });

  it("should return `NaN` if `NaN` is passed with incompatible or \
       relative units", () => {
    expect(compare([Number.NaN, UNIT.Em], [10, UNIT.Em])).toBeNaN();
    expect(compare([10, UNIT.Px], [Number.NaN, UNIT.Deg])).toBeNaN();
    expect(
      compare(
        [Number.NaN, UNIT.Em], //
        [Number.NaN, UNIT.Rem],
      ),
    ).toBeNaN();
  });
});
