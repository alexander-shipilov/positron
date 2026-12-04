import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Indexed } from "./indexed";

describe("interface Indexed<TElement>", () => {
  it("should match arrays, strings, and array-like objects", () => {
    expectTypeOf<number[]>().toExtend<Indexed<number>>();
    expectTypeOf<readonly string[]>().toExtend<Indexed<string>>();
    expectTypeOf<string>().toExtend<Indexed<string>>();
    expectTypeOf<ArrayLike<boolean>>().toExtend<Indexed<boolean>>();
  });
});
