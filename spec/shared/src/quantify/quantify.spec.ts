import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Quantify } from "./quantify";
import { QUANTIFY } from "./quantify";

describe("constant QUANTIFY", () => {
  it("should contain all literals described by `Quantify`", () => {
    type Value = (typeof QUANTIFY)[keyof typeof QUANTIFY];

    expectTypeOf<Value>().toEqualTypeOf<Quantify>();
    expect(QUANTIFY.One).toBe("1");
    expect(QUANTIFY.OneMore).toBe("1..*");
    expect(QUANTIFY.Zero).toBe("0");
    expect(QUANTIFY.ZeroOne).toBe("0..1");
    expect(QUANTIFY.ZeroMore).toBe("0..*");
  });
});
