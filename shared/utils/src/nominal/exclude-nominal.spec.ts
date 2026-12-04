import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Any } from "../any/any";

import type { ExcludeNominal } from "./exclude-nominal";
import type { Nominal } from "./nominal";

describe("type ExcludeNominal<T>", () => {
  it("should exclude nominal tags from the given `T`", () => {
    expectTypeOf<ExcludeNominal<Nominal<string>>>().toEqualTypeOf<string>();
    expectTypeOf<ExcludeNominal<Nominal<number>>>().toEqualTypeOf<number>();
    expectTypeOf<ExcludeNominal<Nominal<[]>>>().toEqualTypeOf<[]>();
    expectTypeOf<
      ExcludeNominal<Nominal<Nominal<string, "a">, "b">>
    >().toEqualTypeOf<string>();
  });

  it("should return `T` if `T` is not a nominal type", () => {
    expectTypeOf<ExcludeNominal<string>>().toEqualTypeOf<string>();
    expectTypeOf<ExcludeNominal<[]>>().toEqualTypeOf<[]>();
  });

  it("should handle `never` and `any`", () => {
    expectTypeOf<ExcludeNominal<never>>().toBeNever();
    expectTypeOf<ExcludeNominal<Any>>().toBeAny();
  });
});
