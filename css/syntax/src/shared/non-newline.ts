import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type NonNewline<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "NonNewline"
>;
