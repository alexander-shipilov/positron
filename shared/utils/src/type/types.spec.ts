import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Type } from "@positron/types";

import { Types } from "./types";

describe("enum Types", () => {
  it("should contain the same types as those described by the `Type` \
      type", () => {
    type T = typeof Types;

    expectTypeOf<T[keyof T]>().toEqualTypeOf<Type>();
  });

  it("`Type.Null` should be 'null'", () => {
    expect(Types.Null).toBe("null");
  });

  it("`Type.Bigint` should be `typeof <bigint>`", () => {
    expect(Types.Bigint).toBe(typeof 1n);
  });

  it("`Type.Boolean` should be `typeof <boolean>`", () => {
    expect(Types.Boolean).toBe(typeof true);
  });

  it("`Type.Function` should be `typeof <function>`", () => {
    expect(Types.Function).toBe(typeof (() => {}));
  });

  it("`Type.Number` should be `typeof <number>`", () => {
    expect(Types.Number).toBe(typeof 1);
  });

  it("`Type.Object` should be `typeof <object>`", () => {
    expect(Types.Object).toBe(typeof {});
  });

  it("`Type.String` should be `typeof <string>`", () => {
    expect(Types.String).toBe(typeof "");
  });

  it("`Type.Symbol` should be `typeof <symbol>`", () => {
    expect(Types.Symbol).toBe(typeof Symbol());
  });

  it("`Type.Undefined` should be `typeof <undefined>`", () => {
    expect(Types.Undefined).toBe(typeof undefined);
  });
});
