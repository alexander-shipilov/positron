import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { EmptyObject } from "./empty-object";

describe("type EmptyObject", () => {
  it("should match any non-nullish value", () => {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    expectTypeOf<{}>().toExtend<EmptyObject>();
    expectTypeOf<object>().toExtend<EmptyObject>();
    expectTypeOf<0>().toExtend<EmptyObject>();
    expectTypeOf<"">().toExtend<EmptyObject>();
  });

  it("should not match `null` or `undefined`", () => {
    expectTypeOf<null>().not.toExtend<EmptyObject>();
    expectTypeOf<undefined>().not.toExtend<EmptyObject>();
  });
});
