import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Any } from "../any/any";

import type { Newable } from "./newable";
import type { NonAbstract } from "./non-abstract";

describe("type NonAbstract<TInstantiable>", () => {
  type AbstractClass<I, A extends unknown[] = []> = abstract new (...a: A) => I;
  type ConcreteClass<I, A extends unknown[] = []> = new (...a: A) => I;

  it("should convert an abstract constructor into a concrete `Newable` \
      preserving instance and parameter types", () => {
    type AbstractTarget = AbstractClass<
      { id: number },
      [id: number, name: string]
    >;
    type Result = NonAbstract<AbstractTarget>;

    expectTypeOf<Result>().toEqualTypeOf<
      ConcreteClass<{ id: number }, [id: number, name: string]>
    >();
    expectTypeOf<AbstractTarget>().not.toExtend<Result>();
  });

  it("should preserve an already concrete constructor signature", () => {
    type Existing = ConcreteClass<string, [flag: boolean]>;

    expectTypeOf<NonAbstract<Existing>>().toEqualTypeOf<Existing>();
  });

  it("should handle `never` and `any`", () => {
    expectTypeOf<NonAbstract<never>>().toBeNever();
    expectTypeOf<NonAbstract<Any>>().toEqualTypeOf<Newable<unknown, Any[]>>();
  });
});
