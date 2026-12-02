import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { SetLikeBase } from "./set-like-base";
import type { StrictSetLike } from "./strict-set-like";
import type { UnstrictSetLike } from "./unstrict-set-like";

describe("StrictSetLike", () => {
  it("should extend SetLikeBase and be compatible with ES2015 collections", () => {
    expectTypeOf<StrictSetLike<string>>().toExtend<SetLikeBase<string>>();
    expectTypeOf<Set<string>>().toExtend<StrictSetLike<string>>();
    expectTypeOf<ReadonlySet<string>>().toExtend<StrictSetLike<string>>();
    expectTypeOf<Map<string, number>>().toExtend<StrictSetLike<string>>();
    expectTypeOf<ReadonlyMap<string, number>>().toExtend<StrictSetLike<string>>();
  });

  it("should accept UnstrictSetLike structurally", () => {
    expectTypeOf<UnstrictSetLike<string>>().toExtend<StrictSetLike<string>>();
  });

  it("should enforce strict key types in has()", () => {
    expectTypeOf<Parameters<StrictSetLike<string>["has"]>>().toEqualTypeOf<
      [key: string]
    >();
    expectTypeOf<ReturnType<StrictSetLike<string>["has"]>>().toEqualTypeOf<boolean>();

    void (() => {
      declare const setLike: StrictSetLike<string>;
      declare const unknownKey: unknown;
      setLike.has("valid");
      // @ts-expect-error StrictSetLike.has rejects unknown keys
      setLike.has(unknownKey);
    });
  });
});
