import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SumValue } from "./sum-value";
import type { SumValueEntry } from "./sum-value-entry";

describe("type NumericSumImpl", () => {
  it("should be a non-empty readonly tuple of `NumericSumImplItem`", () => {
    expectTypeOf<readonly [SumValueEntry]>().toExtend<SumValue>();
    expectTypeOf<
      readonly [SumValueEntry, SumValueEntry]
    >().toExtend<SumValue>();
  });

  it("should not allow an empty array or mutable array", () => {
    expectTypeOf<readonly []>().not.toExtend<SumValue>();
    expectTypeOf<[]>().not.toExtend<SumValue>();
    expectTypeOf<SumValue>().not.toExtend<
      [SumValueEntry, ...SumValueEntry[]]
    >();
  });
});
