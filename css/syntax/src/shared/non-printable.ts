import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type NonPrintable<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "NonPrintable"
>;
