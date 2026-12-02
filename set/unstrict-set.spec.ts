import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { UnstrictReadonlySet } from "./unstrict-readonly-set";
import type { UnstrictSet } from "./unstrict-set";
import type { UnstrictSetMutations } from "./unstrict-set-mutations";

describe("UnstrictSet", () => {
  it("should combine UnstrictReadonlySet and UnstrictSetMutations", () => {
    expectTypeOf<UnstrictSet<string>>().toExtend<UnstrictReadonlySet<string>>();
    expectTypeOf<UnstrictSet<string>>().toExtend<UnstrictSetMutations>();
  });

  it("should not accept native ES2015 Set", () => {
    // @ts-expect-error Native Set has strict has() and delete()
    expectTypeOf<Set<string>>().toExtend<UnstrictSet<string>>();
  });
});
