import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { StrictSetMutations } from "./strict-set-mutations";
import type { UnstrictSetMutations } from "./unstrict-set-mutations";

describe("StrictSetMutations", () => {
  it("should be compatible with ES2015 Set and Map", () => {
    expectTypeOf<Set<string>>().toExtend<StrictSetMutations<string>>();
    expectTypeOf<Map<string, number>>().toExtend<StrictSetMutations<string>>();
    expectTypeOf<UnstrictSetMutations>().toExtend<StrictSetMutations<string>>();
  });

  it("should reject ReadonlySet and ReadonlyMap", () => {
    // @ts-expect-error ReadonlySet lacks delete()
    expectTypeOf<ReadonlySet<string>>().toExtend<StrictSetMutations<string>>();
    // @ts-expect-error ReadonlyMap lacks delete()
    expectTypeOf<ReadonlyMap<string, number>>().toExtend<
      StrictSetMutations<string>
    >();
  });

  it("should enforce strict key types in delete()", () => {
    expectTypeOf<
      Parameters<StrictSetMutations<string>["delete"]>
    >().toEqualTypeOf<[key: string]>();
    expectTypeOf<
      ReturnType<StrictSetMutations<string>["delete"]>
    >().toEqualTypeOf<boolean>();

    void (() => {
      declare const mutations: StrictSetMutations<string>;
      declare const unknownKey: unknown;
      mutations.delete("valid");
      // @ts-expect-error StrictSetMutations.delete rejects unknown keys
      mutations.delete(unknownKey);
    });
  });
});
