import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Any } from "../any/any";

import type { Abstract } from "./abstract";
import type { Instantiable } from "./instantiable";

describe("type Abstract<TInstantiable>", () => {
  type AbstractClass<I, A extends unknown[] = []> = abstract new (...a: A) => I;
  type ConcreteClass<I, A extends unknown[] = []> = new (...a: A) => I;

  it("should convert a concrete constructor into an abstract constructor \
      preserving instance and parameter types", () => {
    type Concrete = ConcreteClass<{ id: number }, [id: number, name: string]>;
    type Result = Abstract<Concrete>;

    expectTypeOf<Result>().toEqualTypeOf<
      AbstractClass<{ id: number }, [id: number, name: string]>
    >();
    expectTypeOf<Concrete>().toExtend<Result>();
  });

  it("should preserve an already abstract constructor signature", () => {
    type Existing = AbstractClass<string, [flag: boolean]>;

    expectTypeOf<Abstract<Existing>>().toEqualTypeOf<Existing>();
  });

  it("should handle `never` and `any`", () => {
    expectTypeOf<Abstract<never>>().toBeNever();
    expectTypeOf<Abstract<Any>>().toEqualTypeOf<Instantiable<unknown, Any[]>>();
  });
});
