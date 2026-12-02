import { describe, expect, it } from "@jest/globals";

import { getOwnKeys } from "./get-own-keys";
import { getOwnNamedKeys } from "./get-own-named-keys";
import { getOwnSymbolKeys } from "./get-own-symbol-keys";

describe("own keys helpers", () => {
  const symEnum = Symbol("enum");
  const symHidden = Symbol("hidden");
  const protoSym = Symbol("proto");

  const proto = { inherited: 1, [protoSym]: 2 };
  const target = Object.create(proto) as Record<PropertyKey, unknown>;
  target.a = 1;
  target[symEnum] = 2;
  Object.defineProperty(target, "hidden", { enumerable: false, value: 3 });
  Object.defineProperty(target, symHidden, { enumerable: false, value: 4 });

  it(`${getOwnNamedKeys.name} should return only own enumerable string keys`, () => {
    expect(getOwnNamedKeys(target)).toEqual(["a"]);
  });

  it(`${getOwnSymbolKeys.name} should return only own enumerable symbol keys`, () => {
    expect(getOwnSymbolKeys(target)).toEqual([symEnum]);
  });

  it(`${getOwnKeys.name} should return all own enumerable string and symbol keys`, () => {
    expect(getOwnKeys(target)).toEqual(["a", symEnum]);
  });
});
