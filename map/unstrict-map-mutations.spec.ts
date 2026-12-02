import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { UnstrictSetMutations } from "../set/unstrict-set-mutations";
import type { UnstrictMapMutations } from "./unstrict-map-mutations";

describe("UnstrictMapMutations", () => {
  it("should extend UnstrictSetMutations", () => {
    expectTypeOf<UnstrictMapMutations<string, number>>().toExtend<
      UnstrictSetMutations
    >();
  });

  it("should enforce strict key and value types in set() while allowing unknown in delete()", () => {
    expectTypeOf<
      Parameters<UnstrictMapMutations<string, number>["set"]>
    >().toEqualTypeOf<[key: string, value: number]>();
    expectTypeOf<
      Parameters<UnstrictMapMutations<string, number>["delete"]>
    >().toEqualTypeOf<[key: unknown]>();

    void (() => {
      declare const mutations: UnstrictMapMutations<string, number>;
      declare const unknownKey: unknown;
      expectTypeOf(mutations.set("valid", 42)).toEqualTypeOf<typeof mutations>();
      mutations.delete(unknownKey);
    });
  });
});
