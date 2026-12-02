import { expect } from "@jest/globals";

import type { NumericValue, UnitValue } from "@positron/css-numeric-types";

import {
  CSS,
  CSSMathClamp,
  CSSMathInvert,
  CSSMathMax,
  CSSMathMin,
  CSSMathNegate,
  CSSMathProduct,
  CSSMathSum,
  CSSUnitValue,
} from "../index";

export const WPT_UNIT_GROUPS: Readonly<Record<string, readonly string[]>> = {
  angle: ["deg", "grad", "rad", "turn"],
  flex: ["fr"],
  fontLength: [
    "cap",
    "ch",
    "em",
    "ex",
    "ic",
    "lh",
    "rcap",
    "rch",
    "rem",
    "rex",
    "ric",
    "rlh",
  ],
  frequency: ["hz", "khz"],
  length: ["cm", "in", "mm", "pc", "pt", "px", "q"],
  number: ["number"],
  percent: ["percent"],
  resolution: ["dpcm", "dpi", "dppx", "x"],
  time: ["ms", "s"],
  viewportLength: [
    "dvb",
    "dvh",
    "dvi",
    "dvmax",
    "dvmin",
    "dvw",
    "lvb",
    "lvh",
    "lvi",
    "lvmax",
    "lvmin",
    "lvw",
    "svb",
    "svh",
    "svi",
    "svmax",
    "svmin",
    "svw",
    "vb",
    "vh",
    "vi",
    "vmax",
    "vmin",
    "vw",
  ],
};

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
export const WPT_ALL_UNITS: readonly string[] =
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access
  Object.values(WPT_UNIT_GROUPS).flat();

// eslint-disable-next-line complexity
export function assertStyleValueEquals(
  actual: NumericValue,
  expected: NumericValue,
  epsilon: number = 1e-6,
): void {
  expect(actual.constructor).toBe(expected.constructor);

  if (actual instanceof CSSUnitValue && expected instanceof CSSUnitValue) {
    expect(actual.unit).toBe(expected.unit);
    expect(Math.abs(actual.value - expected.value)).toBeLessThanOrEqual(
      epsilon,
    );

    return;
  }

  if (
    (actual instanceof CSSMathNegate && expected instanceof CSSMathNegate) ||
    (actual instanceof CSSMathInvert && expected instanceof CSSMathInvert)
  ) {
    assertStyleValueEquals(actual.value, expected.value, epsilon);

    return;
  }

  if (actual instanceof CSSMathClamp && expected instanceof CSSMathClamp) {
    const a = actual;
    const e = expected;

    assertStyleValueEquals(a.lower, e.lower, epsilon);
    assertStyleValueEquals(a.value, e.value, epsilon);
    assertStyleValueEquals(a.upper, e.upper, epsilon);

    return;
  }

  if (
    (actual instanceof CSSMathSum && expected instanceof CSSMathSum) ||
    (actual instanceof CSSMathProduct && expected instanceof CSSMathProduct) ||
    (actual instanceof CSSMathMin && expected instanceof CSSMathMin) ||
    (actual instanceof CSSMathMax && expected instanceof CSSMathMax)
  ) {
    const aValues = actual.values;
    const eValues = expected.values;

    expect(aValues.length).toBe(eValues.length);

    for (let i = 0; i < aValues.length; i++) {
      assertStyleValueEquals(aValues[i], eValues[i], epsilon);
    }

    return;
  }

  expect(actual.equals(expected)).toBe(true);
}

export function assertThrowsDomSyntaxError(fn: () => unknown): void {
  expect(fn).toThrow(SyntaxError);
}

export function createSimpleNumericValue(
  value: number,
  unit: string,
): UnitValue {
  if (unit === "number") {
    return CSS.number(value);
  }

  if (unit === "percent") {
    return CSS.percent(value);
  }

  return new CSSUnitValue(value, unit);
}
