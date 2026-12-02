import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { SetLikeBase } from "./set-like-base";
import type { UnstrictSetLike } from "./unstrict-set-like";

describe("UnstrictSetLike", () => {
  it("should extend SetLikeBase", () => {
    expectTypeOf<UnstrictSetLike<string>>().toExtend<SetLikeBase<string>>();
  });

  it("should not accept native ES2015 Set with strict has()", () => {
    // @ts-expect-error Native Set.has expects T rather than unknown
    expectTypeOf<Set<string>>().toExtend<UnstrictSetLike<string>>();
  });

  it("should accept unknown keys and narrow type via type guard in has()", () => {
    expectTypeOf<Parameters<UnstrictSetLike<string>["has"]>>().toEqualTypeOf<
      [key: unknown]
    >();

    void (() => {
      declare const setLike: UnstrictSetLike<string>;
      declare const unknownKey: unknown;
      if (setLike.has(unknownKey)) {
        expectTypeOf(unknownKey).toEqualTypeOf<string>();
      }
    });
  });
});
