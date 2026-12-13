import type { CodePoint } from "@positron/unicode";
import type { Nominal } from "@positron/utils";

export type Ident<TPoint extends CodePoint = CodePoint> = Nominal<
  TPoint,
  "Ident"
>;
