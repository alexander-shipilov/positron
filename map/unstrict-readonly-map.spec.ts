import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { UnstrictSetLike } from "../set/unstrict-set-like";
import type { Optional } from "../utility/optional";
import type { UnstrictReadonlyMap } from "./unstrict-readonly-map";

describe("UnstrictReadonlyMap", () => {
  it("should extend Iterable and UnstrictSetLike", () => {
    expectTypeOf<UnstrictReadonlyMap<string, number>>().toExtend<
      Iterable<[string, number]>
    >();
    expectTypeOf<UnstrictReadonlyMap<string, number>>().toExtend<
      UnstrictSetLike<string>
    >();
  });

  it("should accept unknown keys and return Optional<TValue> in get()", () => {
    expectTypeOf<
      Parameters<UnstrictReadonlyMap<string, number>["get"]>
    >().toEqualTypeOf<[key: unknown]>();
    expectTypeOf<
      ReturnType<UnstrictReadonlyMap<string, number>["get"]>
    >().toEqualTypeOf<Optional<number>>();

    void (() => {
      declare const map: UnstrictReadonlyMap<string, number>;
      declare const unknownKey: unknown;
      expectTypeOf(map.get(unknownKey)).toEqualTypeOf<Optional<number>>();
    });
  });
});
