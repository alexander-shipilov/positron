import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type InputHead<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "Ahead"
>;
