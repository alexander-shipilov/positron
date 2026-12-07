import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Newable } from "./newable";
import type { NewableOverloads } from "./newable-overloads";

describe("type NewableOverloads<TNewable>", () => {
  interface OverloadedConstructor {
    new (x: number): { kind: "num" };
    new (x: string): { kind: "str" };
  }

  it("should extract a union of individual `Newable` signatures", () => {
    expectTypeOf<NewableOverloads<OverloadedConstructor>>().toEqualTypeOf<
      | Newable<{ kind: "num" }, [x: number]>
      | Newable<{ kind: "str" }, [x: string]>
    >();
  });

  it("should preserve a single constructor signature", () => {
    type Single = new (a: boolean) => Date;

    expectTypeOf<NewableOverloads<Single>>().toEqualTypeOf<
      Newable<Date, [a: boolean]>
    >();
  });
});
