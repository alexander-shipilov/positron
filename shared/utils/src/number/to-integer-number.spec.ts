import { describe } from "@jest/globals";

import { testToTypedNumber } from "../__tests__/test-to-[typed]-number";

import { toIntegerNumber } from "./to-integer-number";

describe(`function ${toIntegerNumber.name}(value)`, () => {
  const valid = [Number.MAX_SAFE_INTEGER + 1, Number.MIN_SAFE_INTEGER - 1];
  const invalid = [Number.EPSILON];

  testToTypedNumber(toIntegerNumber, "an integer", valid, invalid);
});
