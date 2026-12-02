import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { SetLikeBase } from "./set-like-base";

describe("SetLikeBase", () => {
  it("should be compatible with ES2015 built-in collections", () => {
    expectTypeOf<Set<string>>().toExtend<SetLikeBase<string>>();
    expectTypeOf<ReadonlySet<string>>().toExtend<SetLikeBase<string>>();
    expectTypeOf<Map<string, number>>().toExtend<SetLikeBase<string>>();
    expectTypeOf<ReadonlyMap<string, number>>().toExtend<SetLikeBase<string>>();
  });

  it("should expose size and keys() returning an IterableIterator", () => {
    expectTypeOf<SetLikeBase<string>["size"]>().toEqualTypeOf<number>();
    expectTypeOf<ReturnType<SetLikeBase<string>["keys"]>>().toExtend<
      IterableIterator<string>
    >();
  });
});
