import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";
import type { UnstrictMap } from "./unstrict-map";
import type { UnstrictMapMutations } from "./unstrict-map-mutations";
import type { UnstrictReadonlyMap } from "./unstrict-readonly-map";

describe("UnstrictMap", () => {
  it("should combine UnstrictMapMutations and UnstrictReadonlyMap", () => {
    expectTypeOf<UnstrictMap<string, number>>().toExtend<
      UnstrictMapMutations<string, number>
    >();
    expectTypeOf<UnstrictMap<string, number>>().toExtend<
      UnstrictReadonlyMap<string, number>
    >();
  });

  it("should not accept native ES2015 Map", () => {
    // @ts-expect-error Native Map has strict has(), get(), and delete()
    expectTypeOf<Map<string, number>>().toExtend<UnstrictMap<string, number>>();
  });
});
