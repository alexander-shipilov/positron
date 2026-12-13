import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type InputNext<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "Ahead"
>;
