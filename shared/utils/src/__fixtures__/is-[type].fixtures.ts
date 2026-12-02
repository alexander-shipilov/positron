import type { Type } from "@positron/types";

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
import { Types } from "../type/types";
import { isUndefined } from "../undefined/is-undefined";

export const isTypeFixtures = new Map<
  (value: unknown) => boolean,
  ReadonlySet<Type>
>([
  [
    isBigint,
    new Set([
      Types.Bigint, //
    ]),
  ],
  [
    isBoolean,
    new Set([
      Types.Boolean, //
    ]),
  ],
  [
    isFunction,
    new Set([
      Types.Function, //
    ]),
  ],
  [
    isIndexKeyLike,
    new Set([
      Types.Number, //
      Types.String,
    ]),
  ],
  [
    isKey,
    new Set([
      Types.Number, //
      Types.String,
      Types.Symbol,
    ]),
  ],
  [
    isNull,
    new Set([
      Types.Null, //
    ]),
  ],
  [
    isNullLike,
    new Set([
      Types.Null, //
      Types.Undefined,
    ]),
  ],
  [
    isNumber,
    new Set([
      Types.Number, //
    ]),
  ],
  [
    isNumeric,
    new Set([
      Types.Bigint, //
      Types.Number,
    ]),
  ],
  [
    isNumericLike,
    new Set([
      Types.Bigint, //
      Types.Boolean,
      Types.Number,
      Types.String,
    ]),
  ],
  [
    isObject,
    new Set([
      Types.Object, //
    ]),
  ],
  [
    isPrimitive,
    new Set([
      Types.Bigint, //
      Types.Boolean,
      Types.Null,
      Types.Number,
      Types.String,
      Types.Symbol,
      Types.Undefined,
    ]),
  ],
  [
    isReference,
    new Set([
      Types.Function, //
      Types.Object,
    ]),
  ],
  [
    isString,
    new Set([
      Types.String, //
    ]),
  ],
  [
    isStringLike,
    new Set([
      Types.Bigint, //
      Types.Boolean,
      Types.Null,
      Types.Number,
      Types.String,
      Types.Undefined,
    ]),
  ],
  [
    isSymbol,
    new Set([
      Types.Symbol, //
    ]),
  ],
  [
    isUndefined,
    new Set([
      Types.Undefined, //
    ]),
  ],
]);
