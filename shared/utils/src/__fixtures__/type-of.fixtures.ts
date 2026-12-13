// noinspection JSPrimitiveTypeWrapperUsage

import type { Type } from "../type/type";
import { TYPE } from "../type/type";

export const typeOfFixtures = new Map<unknown, Type>([
  ["", TYPE.String],
  [() => void 0, TYPE.Function],
  [-Infinity, TYPE.Number],
  [/a/, TYPE.Object],
  [42, TYPE.Number],
  [42n, TYPE.Bigint],
  [[], TYPE.Object],
  [`template1`, TYPE.String],
  [{}, TYPE.Object],
  // eslint-disable-next-line @typescript-eslint/no-extraneous-class
  [class {}, TYPE.Function],
  [false, TYPE.Boolean],
  [Infinity, TYPE.Number],
  [NaN, TYPE.Number],
  [new Boolean(), TYPE.Object],
  [new Number(), TYPE.Object],
  [new String(), TYPE.Object],
  [null, TYPE.Null],
  [Object, TYPE.Function],
  [Symbol(), TYPE.Symbol],
  [true, TYPE.Boolean],
  [undefined, TYPE.Undefined],
]);
