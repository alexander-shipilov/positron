// noinspection JSPrimitiveTypeWrapperUsage

import type { Type } from "@positron/types";

import { Types } from "../type/types";

export const typeOfFixtures = new Map<unknown, Type>([
  ["", Types.String],
  [() => void 0, Types.Function],
  [-Infinity, Types.Number],
  [/a/, Types.Object],
  [42, Types.Number],
  [42n, Types.Bigint],
  [[], Types.Object],
  [`template1`, Types.String],
  [{}, Types.Object],
  // eslint-disable-next-line @typescript-eslint/no-extraneous-class
  [class {}, Types.Function],
  [false, Types.Boolean],
  [Infinity, Types.Number],
  [NaN, Types.Number],
  [new Boolean(), Types.Object],
  [new Number(), Types.Object],
  [new String(), Types.Object],
  [null, Types.Null],
  [Object, Types.Function],
  [Symbol(), Types.Symbol],
  [true, Types.Boolean],
  [undefined, Types.Undefined],
]);
