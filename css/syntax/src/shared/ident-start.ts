import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type IdentStart<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "IdentStart"
>;
