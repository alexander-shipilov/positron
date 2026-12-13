import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type HexDigit<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "HexDigit"
>;
