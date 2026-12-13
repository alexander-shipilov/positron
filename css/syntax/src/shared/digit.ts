import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type Digit<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "Digit"
>;
