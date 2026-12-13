import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type Whitespace<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "Whitespace"
>;
