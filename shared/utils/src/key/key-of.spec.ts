import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { KeyOf } from "./key-of";

describe("type KeyOf<TValue, TKey>", () => {
  type Target = { a: number; b: string };

  it("should extract all keys of `TValue` when `TKey` is omitted", () => {
    expectTypeOf<KeyOf<Target>>().toEqualTypeOf<"a" | "b">();
  });

  it("should intersect keys of `TValue` with `TKey`", () => {
    expectTypeOf<KeyOf<Target, "a" | "c">>().toEqualTypeOf<"a">();
    expectTypeOf<KeyOf<Target, "c">>().toBeNever();
  });
});
