import type { Type } from "../type/type";
import { isBigint } from "../bigint/is-bigint";
import { isBoolean } from "../boolean/is-boolean";
import { isFunction } from "../function/is-function";
import { isIndexKeyLike } from "../indexed/is-index-key-like";
import { isKey } from "../key/is-key";
import { isNull } from "../null/is-null";
import { isNullLike } from "../null/is-null-like";
import { isNumber } from "../number/is-number";
import { isNumeric } from "../numeric/is-numeric";
import { isNumericLike } from "../numeric/is-numeric-like";
import { isObject } from "../object/is-object";
import { isPrimitive } from "../primitive/is-primitive";
import { isReference } from "../reference/is-reference";
import { isString } from "../string/is-string";
import { isStringLike } from "../string/is-string-like";
import { isSymbol } from "../symbol/is-symbol";
import { TYPE } from "../type/type";
import { isUndefined } from "../undefined/is-undefined";

export const isTypeFixtures = new Map<
  (value: unknown) => boolean,
  ReadonlySet<Type>
>([
  [
    isBigint,
    new Set([
      TYPE.Bigint, //
    ]),
  ],
  [
    isBoolean,
    new Set([
      TYPE.Boolean, //
    ]),
  ],
  [
    isFunction,
    new Set([
      TYPE.Function, //
    ]),
  ],
  [
    isIndexKeyLike,
    new Set([
      TYPE.Number, //
      TYPE.String,
    ]),
  ],
  [
    isKey,
    new Set([
      TYPE.Number, //
      TYPE.String,
      TYPE.Symbol,
    ]),
  ],
  [
    isNull,
    new Set([
      TYPE.Null, //
    ]),
  ],
  [
    isNullLike,
    new Set([
      TYPE.Null, //
      TYPE.Undefined,
    ]),
  ],
  [
    isNumber,
    new Set([
      TYPE.Number, //
    ]),
  ],
  [
    isNumeric,
    new Set([
      TYPE.Bigint, //
      TYPE.Number,
    ]),
  ],
  [
    isNumericLike,
    new Set([
      TYPE.Bigint, //
      TYPE.Boolean,
      TYPE.Number,
      TYPE.String,
    ]),
  ],
  [
    isObject,
    new Set([
      TYPE.Object, //
    ]),
  ],
  [
    isPrimitive,
    new Set([
      TYPE.Bigint, //
      TYPE.Boolean,
      TYPE.Null,
      TYPE.Number,
      TYPE.String,
      TYPE.Symbol,
      TYPE.Undefined,
    ]),
  ],
  [
    isReference,
    new Set([
      TYPE.Function, //
      TYPE.Object,
    ]),
  ],
  [
    isString,
    new Set([
      TYPE.String, //
    ]),
  ],
  [
    isStringLike,
    new Set([
      TYPE.Bigint, //
      TYPE.Boolean,
      TYPE.Null,
      TYPE.Number,
      TYPE.String,
      TYPE.Undefined,
    ]),
  ],
  [
    isSymbol,
    new Set([
      TYPE.Symbol, //
    ]),
  ],
  [
    isUndefined,
    new Set([
      TYPE.Undefined, //
    ]),
  ],
]);
