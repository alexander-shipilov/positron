import { describe } from "@jest/globals";

import { testToTypedNumber } from "../__tests__/test-to-[typed]-number";

import { toFiniteNumber } from "./to-finite-number";

describe(`function ${toFiniteNumber.name}(value)`, () => {
  const valid: number[] = [Number.EPSILON, Number.MAX_VALUE, Number.MIN_VALUE];
  const invalid: number[] = [];

  testToTypedNumber(toFiniteNumber, "a finite", valid, invalid);
});
