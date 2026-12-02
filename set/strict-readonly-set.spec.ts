import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { StrictReadonlySet } from "./strict-readonly-set";
import type { StrictSetLike } from "./strict-set-like";
import type { UnstrictReadonlySet } from "./unstrict-readonly-set";

describe("StrictReadonlySet", () => {
  it("should extend Iterable and StrictSetLike", () => {
    expectTypeOf<StrictReadonlySet<string>>().toExtend<Iterable<string>>();
    expectTypeOf<StrictReadonlySet<string>>().toExtend<StrictSetLike<string>>();
  });

  it("should be compatible with ES2015 Set and ReadonlySet", () => {
    expectTypeOf<Set<string>>().toExtend<StrictReadonlySet<string>>();
    expectTypeOf<ReadonlySet<string>>().toExtend<StrictReadonlySet<string>>();
    expectTypeOf<UnstrictReadonlySet<string>>().toExtend<
      StrictReadonlySet<string>
    >();
  });

  it("should support iteration protocols", () => {
    void (() => {
      declare const readonlySet: StrictReadonlySet<string>;
      expectTypeOf([...readonlySet]).toEqualTypeOf<string[]>();
    });
  });
});
