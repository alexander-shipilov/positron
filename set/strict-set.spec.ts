import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { StrictReadonlySet } from "./strict-readonly-set";
import type { StrictSet } from "./strict-set";
import type { StrictSetMutations } from "./strict-set-mutations";
import type { UnstrictSet } from "./unstrict-set";

describe("StrictSet", () => {
  it("should combine StrictReadonlySet and StrictSetMutations", () => {
    expectTypeOf<StrictSet<string>>().toExtend<StrictReadonlySet<string>>();
    expectTypeOf<StrictSet<string>>().toExtend<StrictSetMutations<string>>();
  });

  it("should be compatible with ES2015 Set and UnstrictSet", () => {
    expectTypeOf<Set<string>>().toExtend<StrictSet<string>>();
    expectTypeOf<UnstrictSet<string>>().toExtend<StrictSet<string>>();
  });

  it("should not accept ReadonlySet", () => {
    // @ts-expect-error ReadonlySet lacks delete()
    expectTypeOf<ReadonlySet<string>>().toExtend<StrictSet<string>>();
  });
});
