// numerical-type.spec.ts
import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { NumericalType } from "./numerical-type";
import { NUMERICAL_TYPE } from "./numerical-type";

describe("constant NUMERICAL_TYPE", () => {
  it("should contain all literals described by `NumericalType`", () => {
    type Value = (typeof NUMERICAL_TYPE)[keyof typeof NUMERICAL_TYPE];

    expectTypeOf<Value>().toEqualTypeOf<NumericalType>();
    expect(NUMERICAL_TYPE.Integer).toBe("integer");
    expect(NUMERICAL_TYPE.Number).toBe("number");
  });
});
