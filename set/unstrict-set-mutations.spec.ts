import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { UnstrictSetMutations } from "./unstrict-set-mutations";

describe("UnstrictSetMutations", () => {
  it("should accept unknown keys in delete()", () => {
    expectTypeOf<Parameters<UnstrictSetMutations["delete"]>>().toEqualTypeOf<
      [key: unknown]
    >();
    expectTypeOf<ReturnType<UnstrictSetMutations["delete"]>>().toEqualTypeOf<boolean>();

    void (() => {
      declare const mutations: UnstrictSetMutations;
      declare const unknownKey: unknown;
      mutations.delete(unknownKey);
    });
  });
});
