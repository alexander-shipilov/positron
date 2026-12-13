import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Type } from "./type";
import { TYPE } from "./type";

describe("type Type", () => {
  it('should be \
      | `"bigint"` \
      | `"boolean"` \
      | `"function"` \
      | `"null"` \
      | `"number"` \
      | `"object"` \
      | `"string"` \
      | `"symbol"` \
      | `"undefined"` \
      ', () => {
    expectTypeOf<Type>().toEqualTypeOf<
      | "bigint" //
      | "boolean"
      | "function"
      | "null"
      | "number"
      | "object"
      | "string"
      | "symbol"
      | "undefined"
    >();
  });
});

describe("constant TYPE", () => {
  it("should contain the same types as those described by the `Type` \
      type", () => {
    type T = typeof TYPE;

    expectTypeOf<T[keyof T]>().toEqualTypeOf<Type>();
  });

  it("`Type.Null` should be 'null'", () => {
    expect(TYPE.Null).toBe("null");
  });

  it("`Type.Bigint` should be `typeof <bigint>`", () => {
    expect(TYPE.Bigint).toBe(typeof 1n);
  });

  it("`Type.Boolean` should be `typeof <boolean>`", () => {
    expect(TYPE.Boolean).toBe(typeof true);
  });

  it("`Type.Function` should be `typeof <function>`", () => {
    expect(TYPE.Function).toBe(typeof (() => {}));
  });

  it("`Type.Number` should be `typeof <number>`", () => {
    expect(TYPE.Number).toBe(typeof 1);
  });

  it("`Type.Object` should be `typeof <object>`", () => {
    expect(TYPE.Object).toBe(typeof {});
  });

  it("`Type.String` should be `typeof <string>`", () => {
    expect(TYPE.String).toBe(typeof "");
  });

  it("`Type.Symbol` should be `typeof <symbol>`", () => {
    expect(TYPE.Symbol).toBe(typeof Symbol());
  });

  it("`Type.Undefined` should be `typeof <undefined>`", () => {
    expect(TYPE.Undefined).toBe(typeof undefined);
  });
});
