import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { UnstrictReadonlySet } from "./unstrict-readonly-set";
import type { UnstrictSetLike } from "./unstrict-set-like";

describe("UnstrictReadonlySet", () => {
  it("should extend Iterable and UnstrictSetLike", () => {
    expectTypeOf<UnstrictReadonlySet<string>>().toExtend<Iterable<string>>();
    expectTypeOf<UnstrictReadonlySet<string>>().toExtend<
      UnstrictSetLike<string>
    >();
  });

  it("should support iteration protocols", () => {
    void (() => {
      declare const readonlySet: UnstrictReadonlySet<string>;
      expectTypeOf([...readonlySet]).toEqualTypeOf<string[]>();
    });
  });
});
