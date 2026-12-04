import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { AccessQuantify } from "./access-quantify";
import { ACCESS_QUANTIFY } from "./access-quantify";

describe("constant ACCESS_QUANTIFY", () => {
  it("should contain all literals described by `AccessQuantify`", () => {
    type Value = (typeof ACCESS_QUANTIFY)[keyof typeof ACCESS_QUANTIFY];

    expectTypeOf<Value>().toEqualTypeOf<AccessQuantify>();
    expect(ACCESS_QUANTIFY.ReadOnly).toBe("1");
    expect(ACCESS_QUANTIFY.ReadWrite).toBe("0..1");
  });
});
